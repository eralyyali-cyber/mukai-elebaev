import { useEffect, useState } from "react";
import "./App.css";

const MUKAI_PHOTO =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSECistWLd74QbU6idYoGe4-OkXAhz60z6JFG17uk3WYnrq5sk380VM_A&s=10";

const playPageTurnSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const audioCtx = new AudioCtx();
    const duration = 0.25;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      const t = i / audioCtx.sampleRate;
      const noise = Math.random() * 2 - 1;
      const envelope = Math.exp(-14 * t) * (1 - Math.exp(-70 * t));
      data[i] = noise * envelope * 0.4;
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(700, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.1, audioCtx.currentTime);

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.001,
      audioCtx.currentTime + duration
    );

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();

    source.onended = () => {
      audioCtx.close().catch(() => {});
    };
  } catch {
    // Игнорируем ограничения автовоспроизведения браузера
  }
};

const SLIDES = [
  {
    id: "bio-strict",
    tab: "1. Өмүр баяны",
    badge: "01 / 04 · Өмүр жолу",
    title:
      "Мукай Элебаев: туулган жери, үй-бүлөсү, окуусу, иши жана каза болушу",
    subtitle: "Балалыгынан тартып майдандагы эрдигине чейинки так өмүр баяны",
    image: MUKAI_PHOTO,
    photoCaption:
      "Мукай Элебаев (1906–1944) — кыргыз профессионал прозасынын негиздөөчүсү",
    paragraphs: [
      "Туулган жери жана үй-бүлөсү: 1906-жылы 15-январда Ысык-Көл облусунун Түп районундагы Чоң-Таш айылында туулган. Балалыгы Ысык-Көлдүн жаратылышында өтүп, эрте жетим калган; жакын туугандарынын бири катары Беккулу эскерилет. Жубайы жана жеке үй-бүлөсү тууралуу биздин китептик материалдарда так маалымат жок.",
      "Балалыгы жана 1916-жылдагы Үркүн: Үркүн учурунда эл менен бирге тоо ашууларын басып, Кытайга качкан. Ачарчылык, суук жана жоготуулар оор сыноо болгон; 1919-жылы мекенге кайтып келген.",
      "Окуусу жана билими: Түптөгү окуу жайларында (анын ичинде Монастырдагы чөйрөдө) окуп, 1930-жылы Фрунзедеги педтехникумду аяктаган.",
      "Эмгек жолу жана театр: «Кызыл Кыргызстан» гезитинин редакциясында жана «Кыргызмамбаста» эмгектенген. Алгачкы хорлорго, пьесаларга катышып, «Куйручук» пьесасында Айсулуунун ролун аткарган, концерттерде куудул катары да чыккан.",
      "Сын жана күндөлүк: Сынчы Салижан Жигитовдун белгилешинче, түз айтылган сындардан улам көп каршылыктарга кабылган. Күндөлүктөрүндө каражаттын тартыштыгын жана бир бөлмөдө жашап иштегенин жазган.",
      "Согуш жана каза болушу: 1943-жылы майданга кетип, 1944-жылы 15-майда Улуу Ата Мекендик согушта курман болгон.",
    ],
  },
  {
    id: "works-list",
    tab: "2. Чыгармалары",
    badge: "02 / 04 · Адабий мурас",
    title: "Мукай Элебаевдин чыгармалары жана котормолору",
    subtitle:
      "Поэзия, проза, драматургия жана адабий мурас (тастыкталган негизги тизме)",
    image: MUKAI_PHOTO,
    photoCaption:
      "«Зарыгам», «Ырлар жыйнагы», «Майдан», «Узак жол» жана башка эмгектер",
    paragraphs: [
      "«Зарыгам» (1924-жылдар тегерегинде) — алгачкы ырларынын бири.",
      "«Ырлар жыйнагы» (1931) — поэзиялык жыйнак; өз убагында сын-пикирлерге кабылган.",
      "«Майдан» (1933) — ырлар жыйнагы.",
      "«Узак жол» (1936) — кыргыз адабиятындагы алгачкы автобиографиялык роман.",
      "«Тартыш» — пьеса.",
      "Котормолор жана публицистика: аңгемелер, очерктер жана дүйнөлүк/орус классикасын кыргызчага которуу.",
    ],
  },
  {
    id: "uzak-zhol-about",
    tab: "3. «Узак жол» эмне жөнүндө",
    badge: "03 / 04 · Башкы чыгарма",
    title: "«Узак жол» романы эмне жөнүндө жана автор эмнени айткысы келген?",
    subtitle:
      "1930-жылдардагы адабий жаңылык, башкы идеясы жана тарыхый мааниси",
    image: MUKAI_PHOTO,
    photoCaption:
      "«Узак жол» — адилетсиздикке каршы бунт жана Ала-Тоодогу тынчтык үчүн үн",
    paragraphs: [
      "Роман эмне жөнүндө: 1916-жылдагы Үркүндү, качкындардын оор жолун, Кытайдагы азапты, жетимдикти жана жаш баланын тагдырын автобиографиялык нукта баяндайт.",
      "Автор эмнени айткысы келген: адилетсиздикке, теңсиздикке, зомбулукка жана жакырчылыкка каршы каршылык; бала ата-энесинен ажырабасын, элде тынчтык жана токчулук болсун деген ой.",
      "Талаш жана мааниси: 1935-жылы редакторлор «саясий умтулуусу аз», «кооздугу жок» деп сындаган; бирок жөнөкөйлүгү, чынчылдыгы жана кыргыз прозасына жаңы деңгээл алып келгени менен баалуу.",
    ],
  },
  {
    id: "excerpts",
    tab: "4. Романдан үзүндүлөр",
    badge: "04 / 04 · Түз текст",
    title: "«Узак жол» романынан тандалган үзүндүлөр",
    subtitle: "Доскадан окуу үчүн китептин өзүнөн алынган эпизоддор",
    image: MUKAI_PHOTO,
    photoCaption: "Көркөм деталь жана сүрөттөө чеберчилиги",
    excerpts: [
      {
        label: "1. Түнкү сүрөттөө (Василийдин үйү)",
        quote:
          "«Бир аздан кийин ай көтөрүлдү. Терезеден тийген айдын шооласы үйдүн ичин жаркыратып жиберди. Тыш тыптынч, үйдүн жанында, жайдак короодогу үйлөр эбак жуушап калган; бери четте, арткы буттарын иретсиз керип жиберип, эринип, дардайган бир күрөң үй жатат. Ушул кезде дүйнөдө шырп эткен шыбыш өчүп, Василийдин деңиздеги аралдай жалгыз үйү, толкунсуз көлдө токтогон кемедей каалгып, мемиреп турду».",
        note: "Айдын жарыгы жана түнкү тынчтык аркылуу жалгыздык сезилет.",
      },
      {
        label: "2. Бороондуу түн",
        quote:
          "«Жаттык. Төрдө жаткан бирөө бат эле корулдап уйкуга кетти. Тышта кутурган бороон карды челип, ыргытып турат. Жел бардык күчүн жыйнап келип урганда, жаман үзүк делпилдеп, үйдүн жыгачтары кычырагандай болот, ирегеде чийдин жыртыгынан эрегишкендей борошо кирип, айдап алган карды коломтого чейин буркуратып таштап турат».",
        note: "Табияттын катаалдыгы аркылуу оор турмуш күчөтүлөт.",
      },
      {
        label: "3. Приставдын сүрөтү",
        quote:
          "«Мынабу топту аралап, эки ийиндеги пагондорун жаркылдатып, шапкасын чыкыйта кийип, чочконун кылындай тикийген катуу, сурдуу мурутун чыйратып, элди чүйлүсү менен карап, көк шиберди уйпалап, тынбай ары-бери басып турган ачуулуу, тыгырчык, семиз неме — пристав».",
        note: "Кыска портрет аркылуу бийликтин мүнөзү көрүнөт.",
      },
      {
        label: "4. 1916-жылдагы Музарт ашуусу",
        quote:
          "«Замбирек күрсүлдөп жана бир-эки жолу атылды. Жанкыдан жакын. Эл чуркурай түштү!.. Эл кара талашып алактап кетип баратып, бир кезде Музарттын күркүрөгөн тайгак суусуна көч-мөчү менен, бешиктүү катын бешиги менен камалыша чуркурап барып, чогуу бойдон бир күрүлдөп кирди дейсиң — эми мындагы кыргынды сураба! Чуркураган сансыз үндөр адамдыкы экенин, айбандыкы экенин айрып болбойт... Бир жерде жүктүү мал агып келе жаткан, бир жерде өлүп, суунун четине тырайып чыгып калган, бир жерде көмөлөнүп сууга кетип бараткан баласына чаркырап түшө калып жаткан...»",
        note: "Үркүндүн эң оор тарыхый эпизоддорунун бири.",
      },
    ],
  },
];

export default function App() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [imgStatus, setImgStatus] = useState("loading");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const current = SLIDES[activeIdx];

  useEffect(() => {
    document.documentElement.lang = "ky";
  }, []);

  useEffect(() => {
    setImgStatus("loading");
  }, [activeIdx]);

  const goToSlide = (nextIdx) => {
    setActiveIdx(nextIdx);
    playPageTurnSound();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % SLIDES.length);
        playPageTurnSound();
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
        playPageTurnSound();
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
              onClick={() => goToSlide(idx)}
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
                onClick={() =>
                  goToSlide((activeIdx - 1 + SLIDES.length) % SLIDES.length)
                }
              >
                ← Артка
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => goToSlide((activeIdx + 1) % SLIDES.length)}
              >
                Кийинки бөлүм →
              </button>
            </div>
          </div>

          <aside className="reader-media">
            <figure className="featured-photo">
              {imgStatus === "error" ? (
                <div className="photo-error">
                  Сүрөт жүктөлгөн жок. <code>public/mukai.jpg</code> файлын
                  кошуп, <code>MUKAI_PHOTO = &quot;/mukai.jpg&quot;</code> деп
                  көрсөтүңүз.
                </div>
              ) : (
                <img
                  src={current.image}
                  alt={current.photoCaption}
                  onLoad={() => setImgStatus("loaded")}
                  onError={() => setImgStatus("error")}
                />
              )}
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