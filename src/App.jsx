import { useEffect, useState } from "react";
import "./App.css";

const PHOTO_PORTRAIT =
  "https://knews.kg/wp-content/uploads/2025/05/Mukaj-Elebaev.webp";
const PHOTO_LAKE =
  "https://triptokyrgyzstan.com/sites/default/files/styles/hero/public/media/image/ragulin_vitaliy.jpg.webp?itok=Wq1qCBkP";
const PHOTO_MOUNTAINS =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Ala_Archa_National_Park_Kyrgyzstan.jpg/1280px-Ala_Archa_National_Park_Kyrgyzstan.jpg";

const GALLERY = [
  {
    src: PHOTO_PORTRAIT,
    fallback: PHOTO_LAKE,
    caption: "Мукай Элебаев (1906–1944) — акын, прозаик, драматург, котормочу",
  },
  {
    src: PHOTO_LAKE,
    fallback: PHOTO_MOUNTAINS,
    caption: "Ысык-Көл өрөөнү — жазуучунун туулуп-өскөн мекени",
  },
  {
    src: PHOTO_MOUNTAINS,
    fallback: PHOTO_PORTRAIT,
    caption: "Ала-Тоо ашуулары — 1916-жылдагы Үркүн жана «Узак жол» романы",
  },
];

const SLIDES = [
  {
    id: "bio-strict",
    tab: "1. Өмүр баяны",
    badge: "01 / 04 · Өмүр жолу",
    title: "Мукай Элебаев: туулган жери, үй-бүлөсү, окуусу, иши жана каза болушу",
    subtitle:
      "Башынан аягына чейин тартип менен: кайда туулган, 1916-жылда эмне болгон, кайда окуган, кайда иштеген",
    image: PHOTO_PORTRAIT,
    fallback: PHOTO_LAKE,
    photoCaption:
      "Мукай Элебаев (1906–1944) — кыргыз профессионал прозасынын негиздөөчүлөрүнүн бири",
    paragraphs: [
      "Туулган жери жана үй-бүлөсү: 1906-жылы 15-январда Ысык-Көл облусунун Чоң-Таш айылында туулган. Балалыгы айылда өтүп, эрте жетим калган; үй-бүлөсүндөгү жакындардын бири катары бир тууганы Беккулу эскерилет. (Үй-бүлөлүк абалы жана кимге үйлөнгөнү тууралуу биздин материалдарда так маалымат жок — бул жерди мугалимге ачык тактап айтуу керек.)",
      "Балалыгы жана 1916-жылдагы окуялар (кайда кетти, эмне болду, кайда кайтты): 1916-жылдагы Үркүн учурунда эл менен бирге тоо ашууларын басып, Кытайга качкан. Жолдогу ачарчылык, суук жана жоготуулар оор сыноо болгон; 1919-жылы мекенге кайтып келген.",
      "Кайда тапшырды жана кайда окуду: Мекенге кайткандан кийин билим алууга умтулуп, Түптөгү окуу жайларында (анын ичинде Монастырдагы чөйрөдө) окуп, 1930-жылы Фрунзедеги педтехникумду аяктаган.",
      "Кайда иштеди: Басма сөз жана адабият тармагында эмгектенген — «Кызыл Кыргызстан» гезитинин редакциясында жана «Кыргызмамбаста» иштеген. Ошондой эле театр жана көркөм өнөргө аралашып, алгачкы хорлорго, пьесаларга катышкан (Түптөгү «Куйручук» пьесасында Айсулуунун ролун аткарган, 20-жылдардын экинчи жарымында концерттерде куудул катары да чыккан).",
      "Кыйынчылыктар жана күндөлүк: Сынчы Салижан Жигитовдун белгилешинче, түз айтылган сындардан улам көп каршылыктарга кабылган; күндөлүктөрүндө каражаттын тартыштыгын, бир бөлмөдө жашап эмгектенгенин жазган.",
      "Согуш жана каза болушу: 1943-жылы өз ыктыяры менен майданга кеткен. 1944-жылы 15-майда Улуу Ата Мекендик согушта курман болгон (Псков облусундагы салгылашуулар менен байланыштырылат).",
    ],
  },
  {
    id: "works-list",
    tab: "2. Чыгармалары",
    badge: "02 / 04 · Эмгектер",
    title: "Мукай Элебаевдин чыгармалары жана котормолору",
    subtitle:
      "Поэзия, проза, драматургия жана адабий мурас (биздин булактарда тастыкталган негизги тизме)",
    image: PHOTO_LAKE,
    fallback: PHOTO_MOUNTAINS,
    photoCaption:
      "«Зарыгам», «Ырлар жыйнагы», «Майдан», «Узак жол» жана башка эмгектер",
    paragraphs: [
      "«Зарыгам» (1924-жылдар тегерегинде) — «Эркин-Тоо» гезитинде жарык көргөн алгачкы ырларынын бири.",
      "«Ырлар жыйнагы» (1931) — поэзиялык жыйнак; өз убагында сын-пикирлерге кабылган.",
      "«Майдан» (1933) — ырлар жыйнагы.",
      "«Узак жол» (1936) — кыргыз адабиятындагы алгачкы автобиографиялык роман.",
      "«Тартыш» — пьеса (материалдарда талкууга алынган драмалык эмгек катары эскерилет).",
      "Котормолор жана башка эмгектер: аңгемелер, публицистика жана дүйнөлүк/орус классикасын кыргызчага которуу (анын ичинде Н. В. Гоголдун чыгармалары, ошондой эле Пушкин, Толстой, Горький, Фурманов боюнча маалыматтар).",
    ],
  },
  {
    id: "uzak-zhol-about",
    tab: "3. «Узак жол» эмне жөнүндө",
    badge: "03 / 04 · Негизги роман",
    title: "«Узак жол» романы: эмне жөнүндө жана автор эмнени айткысы келген",
    subtitle:
      "Башкы идеясы, 1935-жылдагы басма сөздөгү талаш жана тарыхый мааниси",
    image: PHOTO_MOUNTAINS,
    fallback: PHOTO_LAKE,
    photoCaption:
      "«Узак жол» — адилетсиздикке каршы бунт жана Ала-Тоодогу тынчтык үчүн үн",
    paragraphs: [
      "Роман эмне жөнүндө: 1916-жылдагы Үркүндү, качкындардын оор жолун, Кытайдагы азапты, жетимдикти жана жаш баланын тагдырын автобиографиялык нукта баяндаган роман.",
      "Эмнени айткысы келген (башкы идея): адилетсиздикке, теңсиздикке, зомбулукка жана жакырчылыкка каршы каршылык; бала ата-энесинен ажырабасын, элде тынчтык жана токчулук болсун деген ой.",
      "Эмне үчүн талаш жараткан: 1935-жылы редакторлор «саясий умтулуусу аз», «кооздугу жок» деп сындаган; бирок роман жөнөкөйлүгү, чынчылдыгы жана кыргыз прозасына жаңы деңгээл алып келгени менен баалуу.",
    ],
  },
  {
    id: "excerpts",
    tab: "4. Үзүндүлөр",
    badge: "04 / 04 · Түз текст",
    title: "«Узак жол» романынан үзүндүлөр жана Бурмакенин образы",
    subtitle:
      "Доскадан окуу үчүн үзүндүлөр жана көркөм деталь аркылуу ачылган образдар",
    image: PHOTO_PORTRAIT,
    fallback: PHOTO_MOUNTAINS,
    photoCaption:
      "Деталь аркылуу чоң тарыхты көрсөтүү — Бурмаке кемпир жана Музарт ашуусу",
    excerpts: [
      {
        label: "1-үзүндү · Түнкү сүрөттөө (Василийдин үйү)",
        quote:
          "«Бир аздан кийин ай көтөрүлдү. Терезеден тийген айдын шооласы үйдүн ичин жаркыратып жиберди. Тыш тыптынч, үйдүн жанында, жайдак короодогу үйлөр эбак жуушап калган; бери четте, арткы буттарын иретсиз керип жиберип, эринип, дардайган бир күрөң үй жатат. Ушул кезде дүйнөдө шырп эткен шыбыш өчүп, Василийдин деңиздеги аралдай жалгыз үйү, толкунсуз көлдө токтогон кемедей каалгып, мемиреп турду».",
        note: "Автордун сүрөтчүлүк чеберчилиги: тынчтык менен жалгыздык бир картинада берилет.",
      },
      {
        label: "2-үзүндү · Бороондуу түн",
        quote:
          "«Жаттык. Төрдө жаткан бирөө бат эле корулдап уйкуга кетти. Тышта кутурган бороон карды челип, ыргытып турат. Жел бардык күчүн жыйнап келип урганда, жаман үзүк делпилдеп, үйдүн жыгачтары кычырагандай болот, ирегеде чийдин жыртыгынан эрегишкендей борошо кирип, айдап алган карды коломтого чейин буркyратып таштап турат».",
        note: "Жокчулук менен табияттын катаалдыгы катар коюлуп, окуянын оордугу күчөтүлөт.",
      },
      {
        label: "3-үзүндү · Приставдын портрети",
        quote:
          "«Мынабу топту аралап, эки ийиндеги пагондорун жаркылдатып, шапкасын чыкыйта кийип, чочконун кылындай тикийген катуу, сурдуу мурутун чыйратып, элди чүйлүсү менен карап, көк шиберди уйпалап, тынбай ары-бери басып турган ачуулуу, тыгырчык, семиз неме — пристав».",
        note: "Кыска портрет аркылуу бийликтин жана басымдын мүнөзү көрсөтүлөт.",
      },
      {
        label: "4-үзндү · 1916-жылдагы Музарт ашуусу",
        quote:
          "«Замбирек күрсүлдөп жана бир-эки жолу атылды. Жанкыдан жакын. Эл чуркурай түштү!.. Эл кара талашып алактап кетип баратып, бир кезде Музарттын күркүрөгөн тайгак суусуна көч-мөчү менен, бешиктүү катын бешиги менен камалыша чуркурап барып, чогуу бойдон бир күрүлдөп кирди дейсиң — эми мындагы кыргынды сураба! Чуркураган сансыз үндөр адамдыкы экенин, айбандыкы экенин айрып болбойт... Бир жерде жүктүү мал агып келе жаткан, бир жерде өлүп, суунун четине тырайып чыгып калган, бир жерде көмөлөнүп сууга кетип бараткан баласына чаркырап түшө калып жаткан...»",
        note: "Үркүндүн эң оор учурунун бири — адамдык жоготуулардын масштабы.",
      },
    ],
  },
];

export default function App() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [currentImg, setCurrentImg] = useState(SLIDES[0].image);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const current = SLIDES[activeIdx];

  useEffect(() => {
    document.documentElement.lang = "ky";
  }, []);

  useEffect(() => {
    setCurrentImg(current.image);
  }, [current]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % SLIDES.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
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
              onClick={() => setActiveIdx(idx)}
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
                  setActiveIdx(
                    (prev) => (prev - 1 + SLIDES.length) % SLIDES.length
                  )
                }
              >
                ← Артка
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  setActiveIdx((prev) => (prev + 1) % SLIDES.length)
                }
              >
                Кийинки бөлүм →
              </button>
            </div>
          </div>

          <aside className="reader-media">
            <figure className="featured-photo">
              <img
                src={currentImg}
                alt={current.title}
                onError={() => {
                  if (current.fallback && currentImg !== current.fallback) {
                    setCurrentImg(current.fallback);
                  }
                }}
              />
              <figcaption>{current.photoCaption}</figcaption>
            </figure>

            <div className="photo-strip">
              {GALLERY.map((item) => (
                <button
                  key={item.caption}
                  type="button"
                  className="strip-item"
                  onClick={() => setCurrentImg(item.src)}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    onError={(e) => {
                      if (e.currentTarget.src !== item.fallback) {
                        e.currentTarget.src = item.fallback;
                      }
                    }}
                  />
                  <span>{item.caption}</span>
                </button>
              ))}
            </div>
          </aside>
        </article>
      </main>
    </div>
  );
}