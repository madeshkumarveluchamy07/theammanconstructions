import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: 'Do you handle complete turnkey construction from design to key handover?',
    answer:
      'Yes. We can manage planning, design, construction and handover as one project.',
  },
  {
    id: 2,
    question: 'How do you ensure structural stability on steep Kodaikanal hillside plots?',
    answer:
      'We study the slope and soil before design. Foundations, retaining walls and drainage are then planned for that site.',
  },
  {
    id: 3,
    question: 'Do you assist with Kodaikanal Municipality and HACA building approvals?',
    answer:
      'Yes, we help with the drawings and application process. Approval is decided by the authorities.',
  },
  {
    id: 4,
    question: 'How do you protect hillside homes against monsoon dampness and mountain cold?',
    answer:
      'We plan waterproofing, roof slopes, site drainage and insulation to suit each home.',
  },
  {
    id: 5,
    question: 'What is the typical construction timeline and structural warranty?',
    answer:
      'The timeline depends on the size, site and approvals. Independent homes typically take 10 to 16 months, backed by a 10-year structural and waterproofing warranty.',
  },
];

/**
 * Centered FAQ accordion section ("Faq / clarify before you start").
 */
export default function AboutFaq() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="section-py"
      style={{ backgroundColor: 'var(--color-bg-sand)' }}
    >
      <div className="container-custom">
        {/* Centered Header (matches Home .section-tag & .section-title) */}
        <div className="text-center mb-5">
          <div className="d-inline-flex flex-column align-items-center mb-2">
            <span className="section-tag d-block mb-0">Faq</span>
            <span
              aria-hidden="true"
              style={{
                width: '32px',
                height: '2px',
                backgroundColor: 'var(--color-primary-orange)',
                marginTop: '6px',
              }}
            />
          </div>

          <h2 className="section-title mb-0">
            CLARIFY BEFORE <span className="text-orange">YOU START</span>
          </h2>
        </div>

        {/* Accordion List */}
        <div
          className="mx-auto d-flex flex-column"
          style={{
            maxWidth: '920px',
            gap: '14px',
          }}
        >
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white"
                style={{
                  borderRadius: '4px',
                  boxShadow: '0 2px 10px rgba(20, 24, 31, 0.03)',
                  border: '1px solid rgba(20, 24, 31, 0.04)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-100 bg-transparent border-0 d-flex align-items-center justify-content-between gap-3 text-center text-lg-start"
                  style={{
                    padding: 'clamp(16px, 2.2vw, 20px) clamp(16px, 2.8vw, 26px)',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(14.5px, 1.4vw, 17px)',
                    fontWeight: 500,
                    color: '#111827',
                    cursor: 'pointer',
                  }}
                >
                  <span className="flex-grow-1 text-center text-lg-start">{item.question}</span>
                  <span
                    className={`d-inline-flex align-items-center justify-content-center flex-shrink-0 faq-icon${isOpen ? ' is-open' : ''}`}
                    style={{ color: isOpen ? '#FC3F04' : '#14181F' }}
                  >
                    {isOpen ? <Minus size={18} strokeWidth={1.9} /> : <Plus size={18} strokeWidth={1.75} />}
                  </span>
                </button>

                <div
                  className={`faq-answer-collapse${isOpen ? ' is-open' : ''}`}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <div
                      className="text-center text-lg-start faq-answer-body"
                      style={{
                        padding: '0 clamp(16px, 2.8vw, 26px) clamp(16px, 2.2vw, 20px)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: '#4B5563',
                      }}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
