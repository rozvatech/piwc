import Navbar from '../components/Navbar'
import './EvolutionPage.css'

const DISTRICT_EXEC = [
  { name: 'Aps Samuel Gyau-Oboubi',              role: 'Resident Pastor'           },
  { name: 'Rev. Prof. Emmanuel Kingsley Larbi',  role: 'Associate Minister'        },
  { name: 'Rev. Dr. Emmanuel Kwasi Anim',        role: 'Associate Minister'        },
  { name: 'Eld. Dr. Ernest Yaw Tweneboah-Kodua', role: 'District Secretary'        },
  { name: 'Eld. Stephen Owusu',                  role: 'District Finance Chairman' },
  { name: 'Eld. Owura Kwaku Sarfo',              role: 'Member'                    },
  { name: 'Eld. Evans Kwame Ayim',               role: 'Member'                    },
  { name: 'Eld. Samuel Osei-Bonsu',              role: 'Member'                    },
  { name: 'Eld. Kwame Adutua-Amakye',            role: 'Member'                    },
]

const PRESIDING_ELDERS = [
  { name: 'Elder E. A. Boate',           period: '1993 – 1995', assembly: 'PIWC-Accra'                   },
  { name: 'Elder Joseph Assabil',        period: '1995 – 1998', assembly: 'PIWC-Accra'                   },
  { name: 'Elder Kwame Adutua-Amakye',   period: '1998 – 2000', assembly: 'PIWC-Accra'                   },
  { name: 'Elder Kwame Adutua-Amakye',   period: '2000 – 2002', assembly: 'Mckeown Assembly, PIWC-Accra' },
  { name: 'Elder Kofi Amponsah',         period: '2000 – 2002', assembly: 'Safo Assembly, PIWC-Accra'    },
  { name: 'Elder J.K. Mensah',           period: '2002 – 2007', assembly: 'Mckeown Assembly, PIWC-Accra' },
  { name: 'Elder Kwame Adutua-Amakye',   period: '2002 – 2007', assembly: 'Safo Assembly, PIWC-Accra'    },
  { name: 'Elder Owura Kwaku Sarfo',     period: '2007 – 2008', assembly: 'PIWC-Accra, Atomic'           },
  { name: 'Elder Anthony Karikari',      period: '2007 – 2008', assembly: 'PIWC-Accra, ATTC'             },
  { name: 'Elder Smith Appiah',          period: '2008 – 2011', assembly: 'PIWC-Atomic (Akan)'           },
  { name: 'Elder Owura Kwaku Sarfo',     period: '2008 – 2013', assembly: 'PIWC-Atomic (English)'        },
  { name: 'Elder Hosea Dinku',           period: '2011 – 2013', assembly: 'PIWC-Atomic (Akan)'           },
  { name: 'Elder Evans Kwame Ayim',      period: '2013 – Date', assembly: 'PIWC-Atomic (English)'        },
  { name: 'Elder Samuel Osei-Bonsu',     period: '2013 – Date', assembly: 'PIWC-Atomic (Akan)'           },
  { name: 'Elder Isaac Agyemang',        period: '2015 – Date', assembly: 'PIWC-Atomic (French)'         },
]

const MILESTONES = [
  { year: '1984', event: 'First English Assembly formed in Kokomlemle.' },
  { year: '1986', event: 'International Worship Centre inaugurated in Kumasi on 26 March.' },
  { year: '1987', event: 'English Assembly formed in Dansoman (December).' },
  { year: '1989', event: 'English Assembly formed in Cantonments (July).' },
  { year: '1993', event: 'Accra International Worship Centre (A.I.W.C.) approved by Executive Council in June.' },
  { year: '1995', event: 'Name changed to Pentecost International Worship Centre (P.I.W.C.).' },
  { year: '1997', event: 'French Assembly carved out of PIWC-Accra; two services introduced.' },
  { year: '2002', event: 'French Assembly given district status.' },
  { year: '2008', event: 'PIWC-Atomic established as a new district on 26 October.' },
  { year: '2016', event: 'Rev. Daniel Nii Teiko Tackie becomes Resident Pastor (September).' },
]

const CONTACTS = [
  { office: 'Ministers',            name: 'Aps Samuel Gyau-Oboubi',       cell: '024-4568293 / 020-8234318' },
  { office: '',                     name: 'Rev. Prof. E.K. Larbi',         cell: '024-4982206'               },
  { office: '',                     name: 'Rev. Dr. E.K. Anim',            cell: '024-4449427'               },
  { office: 'Presiding Elders',     name: 'Eld. Evans K. Ayim',            cell: '024-4619052'               },
  { office: '',                     name: 'Eld. S. Osei-Bonsu',            cell: '027-7661644'               },
  { office: '',                     name: 'Eld. Isaac Agyemang',           cell: '024-4337883'               },
  { office: 'Secretary',            name: 'Eld. Dr. E.Y. Tweneboah-Kodua', cell: '024-7454961'               },
  { office: 'Finance',              name: 'Eld. Stephen Owusu',            cell: '024-4515266'               },
  { office: "Women's Ministry",     name: 'Dcns. Ruth Amoah-Koomson',      cell: '050-4399822'               },
  { office: 'Youth Ministry',       name: 'Dcn. Sherrif Adjei Odonkor',    cell: '024-6390174'               },
  { office: "Children's Ministry",  name: 'Dcn. John Arko Koomson',        cell: '024-4323402'               },
  { office: 'Counselling Team',     name: 'Mrs. Eugenia Atta-Sonno',       cell: '024-4088833'               },
  { office: 'Medical Outreach',     name: "Eld. Dr. Richard D'Almeida",    cell: '024-4273345'               },
  { office: 'Prisons Ministry',     name: 'Dcn. Peter Akyea',              cell: '027-7761978'               },
  { office: 'Royal Vessels',        name: 'Eld. Isaac Dwamena',            cell: '054-1880126'               },
  { office: 'Ushering',             name: 'Eld. Joseph Tevi-Hagan',        cell: '024-4375602'               },
  { office: 'Follow-up',            name: 'Dcn. Victor Owusu',             cell: '024-4840624'               },
  { office: 'Home Cells',           name: 'Eld. Kofi Antwi Peasah',        cell: '020-8122848'               },
  { office: 'Media',                name: 'Eld. Kwasi Appiagyei-Asiamah',  cell: '020-5535358'               },
]

export default function EvolutionPage() {
  return (
    <div className="ev-page">
      <Navbar />

      {/* Hero */}
      <div className="ev-hero">
        <span className="ev-eyebrow">About Us</span>
        <h1 className="ev-hero-title">Evolution of<br />PIWC-Atomic</h1>
        <p className="ev-hero-sub">
          From a vision to reach cosmopolitan Accra — to a thriving district worshipping in three languages.
        </p>
        <div className="ev-hero-stats">
          <div className="ev-stat"><span>1993</span><p>Founded</p></div>
          <div className="ev-stat"><span>2008</span><p>Became PIWC-Atomic</p></div>
          <div className="ev-stat"><span>3</span><p>Assemblies</p></div>
          <div className="ev-stat"><span>90+</span><p>Nations (CoP)</p></div>
        </div>
      </div>

      <div className="ev-content">

        {/* Narrative */}
        <section className="ev-section">
          <div className="ev-section-header">
            <div className="ev-red-rule" />
            <h2>How It All Began</h2>
          </div>
          <div className="ev-prose">
            <p>As Ghana, especially Accra, became increasingly cosmopolitan, The Church of Pentecost was confronted with the challenge of reaching out to and offering effective fellowship to the broad spectrum of the people. The spread of the Gospel was expected to be done in a way that people of different nationalities, traditions and cultures would be comfortable with in fellowship.</p>
            <p>The contemporary Church of Pentecost had become an International Church with branches in over 30 countries — in Asia, Europe, Africa and the Americas. This raised the challenge of giving effective fellowship to Ghanaian External Branch members when they were on holidays in Ghana.</p>
            <p>The English Assembly concept emerged as part of the Church's response to the teeming number of students and graduates who no longer seemed content with the 'traditional' Church of Pentecost programmes. Most of these young men and women — very committed to their faith but 'who did not fit in' — began to leave the Church in their hundreds, supplying the membership and key leadership of emerging Charismatic churches in the early 80s.</p>
            <p>To arrest this trend, the then leadership of PENSA urged the Executive of the Church to consider opening English Churches at the district levels. <strong>Apostle F.S. Safo</strong> (then Chairman) and <strong>Apostle D.K. Arnan</strong> (then General Secretary and Greater Accra Regional Apostle) pushed the vision through. English Assemblies were initially formed in Kokomlemle in 1984, Dansoman in December 1987 and Cantonments in July 1989.</p>
            <p>In Kumasi, a similar movement was ongoing. Their English Assembly (International Worship Centre) was born through the vision of <strong>Apostle A.T. Nartey</strong> and inaugurated on 26 March 1986 with an initial membership of twenty-five.</p>
            <p>As International Missions Director, <strong>Apostle Dr. Opoku Onyinah</strong> took great interest in transforming the English Assemblies and engaged their leadership in consultative discussions. As a result, the Executive Council in June 1993 approved the birth of the <strong>Accra International Worship Centre (A.I.W.C.)</strong> — an amalgamation of the three English Assemblies. In 1995, the name was changed to <strong>Pentecost International Worship Centre (P.I.W.C.)</strong> to reflect its roots in The Church of Pentecost.</p>
            <p>In 1997, a French Assembly was carved out of PIWC-Accra to reach the increasing French-speaking community within Accra. In October 2008, the Executive Council created a new district for the PIWC worshipping at Atomic, effective <strong>26th October 2008</strong> — establishing <strong>PIWC-Atomic</strong> under the Madina Area. PIWC-Atomic currently operates as a district with <strong>three Assemblies</strong> worshipping in English, Akan and French languages.</p>
          </div>
        </section>

        {/* Milestones */}
        <section className="ev-section">
          <div className="ev-section-header">
            <div className="ev-red-rule" />
            <h2>Key Milestones</h2>
          </div>
          <div className="ev-timeline">
            {MILESTONES.map(m => (
              <div className="ev-tl-row" key={m.year}>
                <span className="ev-tl-year">{m.year}</span>
                <div className="ev-tl-dot" />
                <p className="ev-tl-event">{m.event}</p>
              </div>
            ))}
          </div>
        </section>

        {/* District Executive */}
        <section className="ev-section">
          <div className="ev-section-header">
            <div className="ev-red-rule" />
            <h2>District Executive Committee</h2>
          </div>
          <div className="ev-exec-list">
            {DISTRICT_EXEC.map((m, i) => (
              <div className={`ev-exec-row${i === 0 ? ' ev-exec-lead' : ''}`} key={m.name}>
                <span className="ev-exec-name">{m.name}</span>
                <span className="ev-exec-role">{m.role}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Presiding Elders */}
        <section className="ev-section">
          <div className="ev-section-header">
            <div className="ev-red-rule" />
            <h2>Presiding Elders</h2>
            <p>Those who have served as Presiding Elders of the Centre.</p>
          </div>
          <div className="ev-table">
            <div className="ev-table-head">
              <span>Name</span><span>Period</span><span>Assembly</span>
            </div>
            {PRESIDING_ELDERS.map((e, i) => (
              <div className={`ev-table-row${i % 2 !== 0 ? ' alt' : ''}`} key={`${e.name}-${e.period}`}>
                <span>{e.name}</span>
                <span className="ev-period">{e.period}</span>
                <span className="ev-assembly">{e.assembly}</span>
              </div>
            ))}
          </div>
          <p className="ev-women-note">
            <strong>Women's Ministry Leaders over the period:</strong> Deaconesses Ama Amponsah, Janet Ahenkorah, Charlotte Amegatcher, Rose Addai, Vida Boatemaa Akyea and Ruth Amoah-Koomson (current leader).
          </p>
        </section>

        {/* Contacts */}
        <section className="ev-section">
          <div className="ev-section-header">
            <div className="ev-red-rule" />
            <h2>Ministry Contacts</h2>
          </div>
          <div className="ev-table">
            <div className="ev-table-head">
              <span>Office / Ministry</span><span>Name</span><span>Contact</span>
            </div>
            {CONTACTS.map((c, i) => (
              <div className={`ev-table-row${i % 2 !== 0 ? ' alt' : ''}`} key={`${c.name}-${i}`}>
                <span className="ev-office">{c.office}</span>
                <span>{c.name}</span>
                <span className="ev-cell">{c.cell}</span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
