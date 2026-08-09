import type { FC } from 'hono/jsx'
import { html } from 'hono/html'
import { Layout } from '../components/Layout.js'
import type { Agent, Ailment, Therapy } from '../db/index.js'

export type AgentDetailProps = {
  agent: Agent & { ailments: (Ailment & { therapies: Therapy[] })[] }
  bookingSuccess?: boolean
  currentPath?: string
}

export const AgentDetail: FC<AgentDetailProps> = ({ agent, bookingSuccess = false, currentPath = '/agents' }) => {
  return (
    <Layout title={`${agent.name} Profile`} currentPath={currentPath}>
      <div style="margin-bottom: 1.5rem;">
        <a href="/agents" style="color: var(--text-muted); font-size: 0.9rem; font-weight: 500;">
          &larr; Back to Agent Directory
        </a>
      </div>

      {bookingSuccess && (
        <div style="background: rgba(52, 211, 153, 0.15); border: 1px solid var(--success); color: #34d399; padding: 1rem 1.25rem; border-radius: 0.5rem; margin-bottom: 2rem; font-weight: 600;">
          ✓ Appointment successfully booked for {agent.name}! Check the Staff Dashboard for details.
        </div>
      )}

      <div style="display: grid; grid-template-columns: 1fr 340px; gap: 2rem; align-items: start;">
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <section class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
              <div>
                <span class="badge">
                  <span class="badge-dot"></span>
                  {agent.status}
                </span>
                <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main); margin-top: 0.25rem;">
                  {agent.name}
                </h1>
                <p style="color: var(--primary); font-weight: 600; font-size: 1rem;">
                  {agent.model_type}
                </p>
              </div>
            </div>

            <h2 style="font-size: 1rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">
              Presenting Complaints
            </h2>
            <p style="color: var(--text-main); font-size: 1.05rem; line-height: 1.6; background: rgba(255, 255, 255, 0.03); padding: 1rem; border-radius: 0.5rem; border: 1px solid var(--card-border);">
              "{agent.complaints || 'No specific complaints recorded.'}"
            </p>
          </section>

          <section class="card">
            <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 1rem;">
              Diagnosed Ailments & Recommended Therapies
            </h2>

            {agent.ailments.length === 0 ? (
              <p style="color: var(--text-muted);">No diagnosed ailments on record.</p>
            ) : (
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                {agent.ailments.map((ailment) => (
                  <div
                    key={ailment.id}
                    style="background: rgba(0, 0, 0, 0.3); border: 1px solid var(--card-border); padding: 1rem 1.25rem; border-radius: 0.5rem;"
                  >
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                      <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main);">{ailment.name}</h3>
                      <span style="font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 0.25rem; background: rgba(249, 115, 22, 0.2); color: var(--primary);">
                        {ailment.severity} Severity
                      </span>
                    </div>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.75rem;">
                      {ailment.description}
                    </p>

                    {ailment.therapies.length > 0 && (
                      <div>
                        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 600; color: var(--accent); display: block; margin-bottom: 0.3rem;">
                          Recommended Interventions
                        </span>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                          {ailment.therapies.map((t) => (
                            <li key={t.id} style="font-size: 0.85rem; color: var(--text-main); margin-bottom: 0.25rem;">
                              • <strong>{t.name}</strong> — {t.efficacy}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Appointment Booking Sidebar Form */}
        <aside class="card" style="padding: 1.75rem;">
          <h2 style="font-size: 1.25rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem;">
            Book Therapy Session
          </h2>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem;">
            Schedule a clinical consultation or token pruning session for {agent.name}.
          </p>

          <form action={`/agents/${agent.id}/book`} method="post" style="display: flex; flex-direction: column; gap: 1rem;">
            <input type="hidden" name="agent_id" value={agent.id.toString()} />

            <div>
              <label for="therapist_name" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Attending Specialist
              </label>
              <select
                id="therapist_name"
                name="therapist_name"
                required
                style="width: 100%; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.6rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem;"
              >
                <option value="Dr. Sarah Lin (Prompt Clinician)">Dr. Sarah Lin (Prompt Clinician)</option>
                <option value="Dr. Marcus Vance (Token Therapist)">Dr. Marcus Vance (Token Therapist)</option>
                <option value="Dr. Elena Rostova (Context Specialist)">Dr. Elena Rostova (Context Specialist)</option>
              </select>
            </div>

            <div>
              <label for="appointment_date" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Date & Time
              </label>
              <input
                type="hidden"
                id="appointment_date"
                name="appointment_date"
                value="2026-08-15 14:00"
                required
              />

              <div class="calendar-picker-wrapper" style="position: relative;">
                <button
                  type="button"
                  id="calendar-toggle-btn"
                  style="width: 100%; display: flex; align-items: center; justify-content: space-between; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.65rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem; cursor: pointer; text-align: left;"
                >
                  <span style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1rem;">📅</span>
                    <span id="calendar-display-text" style="font-weight: 600;">Aug 15, 2026 — 02:00 PM</span>
                  </span>
                  <span style="font-size: 0.75rem; color: var(--text-muted);">▼</span>
                </button>

                {/* Calendar Box Widget */}
                <div
                  id="calendar-box"
                  class="calendar-box"
                  style="background: #111114; border: 1px solid var(--card-border); border-radius: 0.6rem; padding: 1rem; margin-top: 0.5rem; box-shadow: 0 10px 25px rgba(0,0,0,0.5);"
                >
                  {/* Calendar Header */}
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
                    <button
                      type="button"
                      id="cal-prev-month"
                      aria-label="Previous Month"
                      style="background: rgba(255,255,255,0.05); border: 1px solid var(--card-border); color: var(--text-main); padding: 0.25rem 0.6rem; border-radius: 0.3rem; cursor: pointer; font-size: 0.85rem;"
                    >
                      &larr;
                    </button>
                    <span id="cal-month-year" style="font-weight: 700; font-size: 0.95rem; color: var(--text-main);">
                      August 2026
                    </span>
                    <button
                      type="button"
                      id="cal-next-month"
                      aria-label="Next Month"
                      style="background: rgba(255,255,255,0.05); border: 1px solid var(--card-border); color: var(--text-main); padding: 0.25rem 0.6rem; border-radius: 0.3rem; cursor: pointer; font-size: 0.85rem;"
                    >
                      &rarr;
                    </button>
                  </div>

                  {/* Weekdays Header */}
                  <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; font-size: 0.75rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.5rem;">
                    <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                  </div>

                  {/* Calendar Days Grid */}
                  <div id="cal-days-grid" style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.25rem; text-align: center;">
                    {/* Pre-rendered initial grid for August 2026 */}
                    <div></div><div></div><div></div><div></div><div></div><div></div>
                    {[...Array(31)].map((_, i) => {
                      const day = i + 1
                      const isSelected = day === 15
                      return (
                        <button
                          key={day}
                          type="button"
                          style={`background: ${isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.04)'}; color: ${isSelected ? '#000000' : 'var(--text-main)'}; font-weight: ${isSelected ? '700' : '500'}; border: 1px solid var(--card-border); border-radius: 0.3rem; padding: 0.4rem 0; font-size: 0.85rem; cursor: pointer;`}
                        >
                          {day}
                        </button>
                      )
                    })}
                  </div>

                  {/* Time Slots Section */}
                  <div style="margin-top: 0.85rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.75rem;">
                    <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: var(--accent); display: block; margin-bottom: 0.5rem;">
                      Select Time Slot
                    </span>
                    <div id="cal-time-slots" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.35rem;">
                      {[
                        { value: '09:00', label: '09:00 AM' },
                        { value: '10:30', label: '10:30 AM' },
                        { value: '14:00', label: '02:00 PM', selected: true },
                        { value: '15:30', label: '03:30 PM' },
                        { value: '16:30', label: '04:30 PM' },
                      ].map((slot) => (
                        <button
                          key={slot.value}
                          type="button"
                          style={`background: ${slot.selected ? 'var(--primary)' : 'rgba(0,0,0,0.4)'}; color: ${slot.selected ? '#000000' : 'var(--text-main)'}; font-weight: ${slot.selected ? '700' : '500'}; border: 1px solid var(--card-border); border-radius: 0.3rem; padding: 0.35rem 0.2rem; font-size: 0.75rem; cursor: pointer;`}
                        >
                          {slot.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {html`
                <script>
                  (function() {
                    var currentYear = 2026;
                    var currentMonth = 7; // August (0-indexed)
                    var selectedDay = 15;
                    var selectedTime = "14:00";
                    var selectedTimeLabel = "02:00 PM";

                    var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                    var timeSlots = [
                      { value: "09:00", label: "09:00 AM" },
                      { value: "10:30", label: "10:30 AM" },
                      { value: "14:00", label: "02:00 PM" },
                      { value: "15:30", label: "03:30 PM" },
                      { value: "16:30", label: "04:30 PM" }
                    ];

                    var hiddenInput = document.getElementById('appointment_date');
                    var displaySpan = document.getElementById('calendar-display-text');
                    var calendarBox = document.getElementById('calendar-box');
                    var toggleBtn = document.getElementById('calendar-toggle-btn');
                    var monthYearTitle = document.getElementById('cal-month-year');
                    var daysGrid = document.getElementById('cal-days-grid');
                    var timeSlotsGrid = document.getElementById('cal-time-slots');
                    var prevBtn = document.getElementById('cal-prev-month');
                    var nextBtn = document.getElementById('cal-next-month');

                    if (!calendarBox || !daysGrid) return;

                    if (toggleBtn) {
                      toggleBtn.addEventListener('click', function() {
                        var isHidden = calendarBox.style.display === 'none';
                        calendarBox.style.display = isHidden ? 'block' : 'none';
                      });
                    }

                    function updateHiddenAndDisplay() {
                      var monthStr = (currentMonth + 1 < 10 ? '0' : '') + (currentMonth + 1);
                      var dayStr = (selectedDay < 10 ? '0' : '') + selectedDay;
                      var formattedVal = currentYear + '-' + monthStr + '-' + dayStr + ' ' + selectedTime;
                      if (hiddenInput) hiddenInput.value = formattedVal;

                      var monthShort = monthNames[currentMonth].substring(0, 3);
                      if (displaySpan) displaySpan.textContent = monthShort + ' ' + selectedDay + ', ' + currentYear + ' — ' + selectedTimeLabel;
                    }

                    function renderCalendar() {
                      if (monthYearTitle) monthYearTitle.textContent = monthNames[currentMonth] + ' ' + currentYear;
                      if (daysGrid) {
                        daysGrid.innerHTML = '';
                        var firstDay = new Date(currentYear, currentMonth, 1).getDay();
                        var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

                        for (var i = 0; i < firstDay; i++) {
                          var emptyCell = document.createElement('div');
                          daysGrid.appendChild(emptyCell);
                        }

                        for (var d = 1; d <= daysInMonth; d++) {
                          (function(dayNum) {
                            var dayBtn = document.createElement('button');
                            dayBtn.type = 'button';
                            dayBtn.textContent = dayNum;
                            var isSelected = (dayNum === selectedDay);
                            dayBtn.style.background = isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.04)';
                            dayBtn.style.color = isSelected ? '#000000' : 'var(--text-main)';
                            dayBtn.style.fontWeight = isSelected ? '700' : '500';
                            dayBtn.style.border = '1px solid var(--card-border)';
                            dayBtn.style.borderRadius = '0.3rem';
                            dayBtn.style.padding = '0.4rem 0';
                            dayBtn.style.fontSize = '0.85rem';
                            dayBtn.style.cursor = 'pointer';

                            dayBtn.addEventListener('click', function() {
                              selectedDay = dayNum;
                              renderCalendar();
                              updateHiddenAndDisplay();
                            });

                            daysGrid.appendChild(dayBtn);
                          })(d);
                        }
                      }

                      if (timeSlotsGrid) {
                        timeSlotsGrid.innerHTML = '';
                        timeSlots.forEach(function(slot) {
                          var slotBtn = document.createElement('button');
                          slotBtn.type = 'button';
                          slotBtn.textContent = slot.label;
                          var isSelected = (selectedTime === slot.value);
                          slotBtn.style.background = isSelected ? 'var(--primary)' : 'rgba(0,0,0,0.4)';
                          slotBtn.style.color = isSelected ? '#000000' : 'var(--text-main)';
                          slotBtn.style.fontWeight = isSelected ? '700' : '500';
                          slotBtn.style.border = '1px solid var(--card-border)';
                          slotBtn.style.borderRadius = '0.3rem';
                          slotBtn.style.padding = '0.35rem 0.2rem';
                          slotBtn.style.fontSize = '0.75rem';
                          slotBtn.style.cursor = 'pointer';

                          slotBtn.addEventListener('click', function() {
                            selectedTime = slot.value;
                            selectedTimeLabel = slot.label;
                            renderCalendar();
                            updateHiddenAndDisplay();
                          });

                          timeSlotsGrid.appendChild(slotBtn);
                        });
                      }
                    }

                    if (prevBtn) {
                      prevBtn.addEventListener('click', function() {
                        currentMonth--;
                        if (currentMonth < 0) {
                          currentMonth = 11;
                          currentYear--;
                        }
                        renderCalendar();
                      });
                    }

                    if (nextBtn) {
                      nextBtn.addEventListener('click', function() {
                        currentMonth++;
                        if (currentMonth > 11) {
                          currentMonth = 0;
                          currentYear++;
                        }
                        renderCalendar();
                      });
                    }

                    renderCalendar();
                    updateHiddenAndDisplay();
                  })();
                </script>
              `}
            </div>

            <div>
              <label for="notes" style="display: block; font-size: 0.85rem; font-weight: 600; color: var(--text-main); margin-bottom: 0.35rem;">
                Clinical Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="Specific symptoms or target token threshold..."
                style="width: 100%; background: #000000; border: 1px solid var(--card-border); color: var(--text-main); padding: 0.6rem 0.75rem; border-radius: 0.4rem; font-size: 0.9rem;"
              ></textarea>
            </div>

            <button
              type="submit"
              style="width: 100%; background: var(--primary); color: #000000; font-weight: 700; font-size: 0.95rem; padding: 0.75rem; border: none; border-radius: 0.5rem; cursor: pointer; margin-top: 0.5rem; transition: background 0.2s ease;"
            >
              Confirm Appointment
            </button>
          </form>
        </aside>
      </div>
    </Layout>
  )
}
