import { useEffect, useState } from "react";
import "./App.css";

// Сгенерированное архивное фото Мукая Элебаева (1930-е гг.)
const PHOTO_PORTRAIT = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600"; // fallback-схема ниже
const HISTORIC_MUKAI = "https://raw.githubusercontent.com/eralyyali-cyber/mukai-elebaev/main/src/assets/mukai_portrait.jpg";

// Встроенный звук перелистывания архивной книги (Audio API)
const playPageTurnSound = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const bufferSize = audioCtx.sampleRate * 0.35;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    
    // Эмуляция шелеста старой бумаги
    for (let i = 0; i < bufferSize; i++) {
      const t = i / audioCtx.sampleRate;
      const noise = Math.random() * 2 - 1;
      const envelope = Math.exp(-12 * t) * (1 - Math.exp(-60 * t));
      const crackle = Math.sin(100 * Math.PI * t) * Math.sin(300 * Math.PI * t);
      data[i] = (noise * 0.4 + crackle * 0.1) * envelope;
    }
    
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(650, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.2, audioCtx.currentTime);
    
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.35, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.33);
    
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();
  } catch (e) {
    // Игнорируем блокировку браузера до первого клика
  }
};

const SLIDES = [
  {
    id: "bio-strict",
    tab: "1. Өмүр баяны",
    badge: "01 / 04 · Өмүр жолу",
    title: "Мукай Элебаев: туулган жери, үй-бүлөсү, окуусу, иши жана каза болушу",
    subtitle: "Балалыгынан тартып майдандагы эрдигине чейинки так өмүр баяны",
    image: "16779780095898302676.jpg",
    photoCaption: "Мукай Элебаев (1906–1944) — кыргыз профессионал прозасынын негиздөөчүсү",
    paragraphs: [
      "Туулган жери жана үй-бүлөсү: 1906-жылы 15-январда Ысык-Көл облусунун Түп районундагы Чоң-Таш айылында туулган. Балалыгы Ысык-Көлдүн кооз жаратылышында өтүп, эрте жетим калган. Атасы Элебай менен апасы эрте каза болуп, туугандарынын колунда чоңойгон. Жакын бир тууганы Беккулу эскерилет. (Жубайы жана жеке үй-бүлөсү тууралуу архивдик адабияттарда так, тастыкталган маалымат калбаган).",
      "Балалыгы жана 1916-жылдагы Үркүн: 10 жашында бүткүл кыргыз эли менен кошо 1916-жылдагы кандуу Үркүндү баштан кечирип, Музарт ашуусу аркылуу Кытайга качкан. Жолдогу ачарчылык, суук жана жоготуулар анын балалык жүрөгүнө өчпөс так калтырган. 1919-жылы туулган жерине кайтып келген.",
      "Окуусу жана билими: Жетимчиликтин оор күндөрүнө карабай билимге умтулуп, Түптөгү айыл чарба мектебинде (Монастырда), кийин Караколдогу интернатта окуган. 1926-жылы Фрунзедеги (Бишкек) кыргыз педтехникумуна кирип, аны 1930-жылы ийгиликтүү аяктаган.",
      "Эмгек жолу жана театрга катышуусу: 1930-жылдан баштап «Кыргызмамбас» (Кыргыз мамлекеттик басмасы) басмасында редактор, «Кызыл Кыргызстан» гезитинде адабий кызматкер болуп иштеген. Театр өнөрүнө да абдан жакын болуп, алгачкы хорлорду уюштурууга катышкан, «Куйручук» пьесасында Айсулуунун ролун ойногон, куудул катары эл алдына чыккан.",
      "Калемдештердин сыны жана кыйынчылыктар: Салижан Жигитов белгилегендей, Мукай өтө принципиалдуу, бетке түз айткан сынчы болгондуктан, адабий чөйрөдө көп бут тосууларга кабылган. Күндөлүгүндө жумалап кара чай менен отурганын, квартирага акча таппай кыйналганын жазган. 1935-жылы анын «Узак жол» романы басмага даярдалганда, саясий редакторлор «саясий умтулуусу аз» деп каршы чыгышкан.",
      "Согуш жана каза болушу: 1943-жылы өз ыктыяры менен Улуу Ата Мекендик согушка аттанган. 1944-жылы 15-майда Псков облусунун майданында эр жүрөктүк менен согушуп, курман болгон."
    ]
  },
  {
    id: "works-list",
    tab: "2. Чыгармалары",
    badge: "02 / 04 · Адабий мурас",
    title: "Мукай Элебаевдин чыгармаларынын толук тизмеси",
    subtitle: "Поэзия, проза, драматургия жана кыргыз тилине жасаган улуу котормолору",
    image: "16779780095898302676.jpg",
    photoCaption: "Мукай Элебаевдин архивдик сүрөтү — кыргыз адабиятынын классиги",
    paragraphs: [
      "«Зарыгам» (1924) — «Эркин-Тоо» гезитине басылып чыккан алгачкы белгилүү ыры.",
      "«Ырлар жыйнагы» (1931) — кыргыз поэзиясындагы алгачкы өз алдынча автордук китептердин бири.",
      "«Майдан» (1933) — коллективдештирүү, жаңы заман жана эмгек темасындагы ырлар жыйнагы.",
      "«Узак жол» (1936) — кыргыз профессионал адабиятынын тарыхындагы эң биринчи автобиографиялык роман. Бул чыгарма улуттук прозаны жаңы деңгээлге көтөргөн.",
      "«Тартыш» (1934–1936) — таптык күрөштү жана жаңы коомдун курулушун чагылдырган драмалык пьесасы.",
      "«Күү» жана «Кандуу жылдар» — аңгемелери, очерктери жана согуш жылдарындагы публицистикасы.",
      "Улуу котормолору: Орус жана дүйнөлүк классиканы кыргыз тилине биринчилерден болуп жеткирген. Н. В. Гоголдун «Ревизор», «Шинель», Л. Н. Толстойдун «Хаджы Мурат», А. С. Пушкиндин, М. Горькийдин чыгармаларын кыргызчага чебердик менен которгон."
    ]
  },
  {
    id: "uzak-zhol-about",
    tab: "3. «Узак жол» эмне жөнүндө",
    badge: "03 / 04 · Башкы чыгарма",
    title: "«Узак жол» романы эмне жөнүндө жана автор эмнени айткысы келген?",
    subtitle: "Кыргыздын биринчи автобиографиялык романынын маңызы жана улуу идеясы",
    image: "16779780095898302676.jpg",
    photoCaption: "Романдын башкы максаты — тарыхый чындыкты жана элдин тагдырын ачуу",
    paragraphs: [
      "Роман эмне жөнүндө? Чыгармада 1916-жылдагы Үркүн окуялары, кыргыз элинин Кытайга качуусу, ал жактагы азап-тозок, жетимдик, ачарчылык, кайра мекенге кайтып келүү жана жаш баланын (автордун өзүнүн) оор турмуш жолу баяндалат. Бул — кыргыз тарыхынын эң кайгылуу барактарын чагылдырган документтик-көркөм чыгарма.",
      "Автор эмнени айткысы келген? «Узак жол» — адилетсиздикке, теңсиздикке, адамды кор кылган жакырчылыкка жана зомбулукка каршы бунт. Мукай бул чыгармасы аркылуу: «Бала ата-энеден ажырабасын, үй-бүлөлөр бөлүнбөсүн, Ата журтта тынчтык болсун, Ала-Тоодо ар дайым токчулук жана эркиндик орносун» деген улуу гуманисттик идеяны айткысы келген.",
      "Чыгарманын жаңылыгы жана мааниси: Мукайга чейин кыргыз прозасында мындай масштабдуу, психологиялык жактан терең, кыска жана таамай тил менен жазылган роман болгон эмес. Ал курулай кооздукту, узун сөздү четке кагып, турмушту кандай болсо, ошондой реалисттик боёктор менен көрсөткөн."
    ]
  },
  {
    id: "excerpts",
    tab: "4. Романдан үзүндүлөр",
    badge: "04 / 04 · Түз текст",
    title: "«Узак жол» романынан тандалган үзүндүлөр",
    subtitle: "Мектепте жана доскадан окуу үчүн китептин өзүнөн алынган эң таасирдүү эпизоддор",
    image: "16779780095898302676.jpg",
    photoCaption: "Мукай Элебаевдин сүрөтчүлүк жана жазуучулук талантынын үлгүлөрү",
    excerpts: [
      {
        label: "1. Түнкү сүрөттөө (Василийдин үйү)",
        quote: "«Бир аздан кийин ай көтөрүлдү. Терезеден тийген айдын шооласы үйдүн ичин жаркыратып жиберди. Тыш тыптынч, үйдүн жанында, жайдак короодогу үйлөр эбак жуушап калган; бери четте, арткы буттарын иретсиз керип жиберип, эринип, дардайган бир күрөң үй жатат. Ушул кезде дүйнөдө шырп эткен шыбыш өчүп, Василийдин деңиздеги аралдай жалгыз үйү, толкунсуз көлдө токтогон кемедей каалгып, мемиреп турду».",
        note: "Айдын жарыгы жана түнкү тынчтык — кадимки кинодогудай көз алдыга тартылат."
      },
      {
        label: "2. Бороондуу түн",
        quote: "«Жаттык. Төрдө жаткан бирөө бат эле корулдап уйкуга кетти. Тышта кутурган бороон карды челип, ыргытып турат. Жел бардык күчүн жыйнап келип урганда, жаман үзүк делпилдеп, үйдүн жыгачтары кычырагандай болот, ирегеде чийдин жыртыгынан эрегишкендей борошо кирип, айдап алган карды коломтого чейин буркyратып таштап турат».",
        note: "Табияттын катаалдыгы аркылуу элдин башына түшкөн оор заман сезилет."
      },
      {
        label: "3. Приставдын сүрөтү (Бийликтин жүзү)",
        quote: "«Мынабу топту аралап, эки ийиндеги пагондорун жаркылдатып, шапкасын чыкыйта кийип, чочконун кылындай тикийген катуу, сурдуу мурутун чыйратып, элди чүйлүсү менен карап, көк шиберди уйпалап, тынбай ары-бери басып турган ачуулуу, тыгырчык, семиз неме — пристав».",
        note: "Кыска жана таамай деталдар менен каармандын мүнөзү ачылган."
      },
      {
        label: "4. 1916-жылдагы Музарт ашуусундагы кыргын",
        quote: "«Замбирек күрсүлдөп жана бир-эки жолу атылды. Жанкыдан жакын. Эл чуркурай түштү!.. Эл кара талашып алактап кетип баратып, бир кезде Музарттын күркүрөгөн тайгак суусуна көч-мөчү менен, бешиктүү катын бешиги менен камалыша чуркурап барып, чогуу бойдон бир күрүлдөп кирди дейсиң — эми мындагы кыргынды сураба! Чуркураган сансыз үндөр адамдыкы экенин, айбандыкы экенин айрып болбойт... Бир жерде жүктүү мал агып келе жаткан, бир жерде өлүп, суунун четине тырайып чыгып калган, бир жерде көмөлөнүп сууга кетип бараткан баласына чаркырап түшө калып жаткан...»",
        note: "Үркүндүн жүрөктү титиреткен тарыхый чындыгы."
      }
    ]
  }
];

export default function App() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const current = SLIDES[activeIdx];

  useEffect(() => {
    document.documentElement.lang = "ky";
  }, []);

  const handleTabChange = (idx) => {
    setActiveIdx(idx);
    playPageTurnSound();
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % SLIDES.length);
    playPageTurnSound();
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    playPageTurnSound();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Игнорируем ошибку полноэкранного режима
    }
  };

  return (
    <div className="page-shell">
      <header className="top-bar">
        <div className="brand-block">
          <span className="brand-pill">Архив · 1906–1944</span>
          <span className="brand-name">Мукай Элебаев</span>
        </div>

        <nav className="nav-list" aria-label="Бөлүмдөр">
          {SLIDES.map((sec, idx) => (
            <button
              key={sec.id}
              type="button"
              className={`nav-btn ${idx === activeIdx ? "active" : ""}`}
              onClick={() => handleTabChange(idx)}
            >
              {sec.tab}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="fs-btn"
          onClick={toggleFullscreen}
          title="Электрондук доска үчүн толук экран"
        >
          {isFullscreen ? "Кадимки экран" : "Толук экран"}
        </button>
      </header>

      <main className="main-area">
        <article className="reader-card">
          <div className="reader-text">
            <div className="reader-top">
              <span className="section-badge">{current.badge}</span>
              <span className="section-count">
                {activeIdx + 1} / {SLIDES.length}
              </span>
            </div>

            <h1 className="main-heading">{current.title}</h1>
            <p className="main-lead">{current.subtitle}</p>

            {current.paragraphs && (
              <div className="story-paragraphs">
                {current.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            )}

            {current.excerpts && (
              <div className="excerpts-list">
                {current.excerpts.map((item, i) => (
                  <section className="excerpt-box" key={i}>
                    <h3 className="excerpt-label">{item.label}</h3>
                    <blockquote className="excerpt-quote">
                      {item.quote}
                    </blockquote>
                    <p className="excerpt-note">{item.note}</p>
                  </section>
                ))}
              </div>
            )}

            <div className="bottom-nav">
              <button
                type="button"
                className="btn-outline"
                onClick={handlePrev}
              >
                ← Артка
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={handleNext}
              >
                Кийинки бөлүм →
              </button>
            </div>
          </div>

          <aside className="reader-media">
            <figure className="featured-photo">
              <img
                src={current.image}
                alt={current.photoCaption}
              />
              <figcaption>{current.photoCaption}</figcaption>
            </figure>
            <div className="vintage-stamp">
              КЫРГЫЗ МАМЛЕКЕТТИК АРХИВИ · 1930-жж.
            </div>
          </aside>
        </article>
      </main>
    </div>
  );
}
