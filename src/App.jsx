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
    caption: "Мукай Элебаев (1906–1944) — акын, прозаик жана котормочу",
  },
  {
    src: PHOTO_LAKE,
    fallback: PHOTO_MOUNTAINS,
    caption: "Ысык-Көл өрөөнү — Чоң-Таш айылы жана балалык чактын мекени",
  },
  {
    src: PHOTO_MOUNTAINS,
    fallback: PHOTO_PORTRAIT,
    caption: "Бийик тоо ашуулары — 1916-жылдагы Үркүн жана «Узак жол» романы",
  },
];

const SLIDES = [
  {
    id: "bio-full",
    tab: "1. Өмүр баяны",
    badge: "01 / 04 · Өмүр жана тагдыр",
    title: "Мукай Элебаевдин өмүр баяны: балалыктан майданга чейин",
    subtitle:
      "1906-жылы Чоң-Ташта башталган өмүр, 1916-жылдагы Үркүн, кайтып келүү, окуу, чыгармачылык жана 1944-жылдагы согуш",
    image: PHOTO_PORTRAIT,
    fallback: PHOTO_LAKE,
    photoCaption:
      "Мукай Элебаев — кыргыз адабиятынын тарыхындагы көрүнүктүү жазуучу жана акын",
    paragraphs: [
      "Мукай Элебаев 1906-жылы 15-январда азыркы Ысык-Көл облусунун Түп районуна караштуу Чоң-Таш айылында туулган. Анын алгачкы балалыгы XX кылымдын башындагы кыргыз айылынын турмушу, Ысык-Көлдүн табияты жана үй-бүлөлүк чөйрө менен тыгыз байланышта өткөн. Бирок баланын бейпил балалык күндөрү узакка созулган жок: жазуучунун өмүр жолу бүтүндөй бир элдин башынан өткөн эң оор тарыхый окуяларга жана оош-кыйыш заманга туш келди.",
      "1916-жылдагы көтөрүлүш жана андан кийинки Үркүн окуялары башталганда Мукай болжол менен он жаштагы бала эле. Эл менен бирге оор тоо ашууларын басып, коопсуздук издеп Кытайга качууга туура келген күндөр жаш бала үчүн өтө оор сыноо болду. Узак жолдогу азап, кыштын суугу, ачарчылык, оорулар жана жакын адамдарынан ажыроо анын эсинде терең из калтырды. Ата-энесинен эрте айрылып, жетим калуу Мукайды кичинекей кезинен эле өз алдынча болууга, турмуштун оорчулугун эрте сезүүгө мажбур кылды.",
      "Оор жылдардагы кыйынчылыктарга жана жетимдикке карабай, Мукай мекенге кайтып келгенден кийин да билимге жана сабаттуулукка умтулуусун токтоткон жок. Ал жаңы ачылган мектептерде жана окуу жайларында окуп, билимин өркүндөтүүгө аракет кылды, коомдук иштерге жана маданий турмушка аралаша баштады. Кийинчерээк Фрунзе (азыркы Бишкек) шаарында окуусун улантып, жаш кыргыз басма сөзү жана адабияты менен тыгыз байланышта иштеп, өзүнүн чыгармачылык жолун бекемдеди.",
      "1924-жылы «Эркин-Тоо» гезитинде «Зарыгам» аттуу алгачкы ыры жарык көргөн. Ошол убактан тартып Мукай Элебаев акын, прозаик, публицист, адабий сынчы жана котормочу катары тааныла баштады. 1930-жылдары анын «Ырлар жыйнагы» (1931), «Майдан» (1933) сыяктуу жыйнактары жана бир катар аңгемелери басылып чыгып, кыргыз адабиятынын өсүшүнө чоң салым кошту.",
      "1936-жылы «Узак жол» романы жарык көрүп, Мукай Элебаев кыргыз профессионал прозасынын негиздөөчүлөрүнүн бири катары таанылды. Кийин Улуу Ата Мекендик согуш башталганда, 1943-жылы өз ыктыяры менен майданга аттанып, жоокердик милдетин аткарып жүрүп, 1944-жылы 15-майда Псков облусундагы салгылашууда баатырларча курман болгон.",
    ],
  },
  {
    id: "childhood-deep",
    tab: "2. Балалык, 1916-жыл",
    badge: "02 / 04 · Өткөн күндөр",
    title: "Чоң-Таштагы балалык, 1916-жылдагы Үркүн жана жетимдик",
    subtitle:
      "Баланын көзү менен көрүнгөн оор күндөр, тоо ашууларындагы сыноолор жана жашоо үчүн күрөш",
    image: PHOTO_LAKE,
    fallback: PHOTO_MOUNTAINS,
    photoCaption:
      "Ысык-Көл өрөөнү — Мукай Элебаевдин балалык эскерүүлөрү башталган аймак",
    paragraphs: [
      "Мукай Элебаевдин балалыгы Ысык-Көлдүн Чоң-Таш айылында башталса да, анын өспүрүм курагы тарыхтын эң оор мезгилине туш келди. 1916-жылдагы окуялар жана Үркүн учурунда миңдеген адамдар менен бирге жолго чыгуу баланын жашоосун кескин өзгөрттү. Кечээ эле үй-бүлөсү жана айылы менен жүргөн бала үчүн күтүлбөгөн жерден оор жол, коркунуч жана белгисиздик башталды.",
      "Жол боюндагы кыйынчылыктар, бийик тоо ашуулары, суук жана тамак-аштын жоктугу качкындардын баарына катуу тийди. Мукай үчүн бул күндөр жөн гана тарыхтагы дата эмес, өзүнүн көзү менен көргөн жана жүрөгүнөн өткөргөн реалдуу трагедия болду. Ата-энесинен эрте ажырап, жетим калуу баланын дүйнөгө болгон көз карашын эрте өзгөртүп, аны турмуштун катаал чындыгы менен бетме-бет келтирди.",
      "Бирок ушундай оор шарттарга карабай, Мукай багынып берген жок. Ал эмгектен качпай, ар кандай кыйынчылыктарды жеңүүгө, окууга жана билим алууга умтулду. Ошол бала кездеги азаптуу тажрыйба кийин анын жазуучулук дүйнөсүнүн негизи болуп, элдин башынан өткөн оор күндөрдү кийинки муундарга жеткирүүгө түрткү берди.",
    ],
  },
  {
    id: "novel-analysis",
    tab: "3. «Узак жол»",
    badge: "03 / 04 · Негизги чыгарма",
    title: "«Узак жол» романы: мазмуну, идеясы жана автордун ою",
    subtitle:
      "Кыргыз адабиятындагы алгачкы автобиографиялык романдын мааниси жана терең мазмуну",
    image: PHOTO_MOUNTAINS,
    fallback: PHOTO_LAKE,
    photoCaption:
      "«Узак жол» (1936) — тарыхый бурулушту баланын тагдыры аркылуу көрсөткөн чыгарма",
    paragraphs: [
      "1936-жылы жарык көргөн «Узак жол» романы — кыргыз адабиятындагы алгачкы автобиографиялык роман. Чыгармада автор өзүнүн балалык тагдырына таянып, 1916-жылдагы Үркүндү, качкындардын азаптуу жолун, Кытайдагы оор турмушту, жетимдикти жана кайра мекенге умтулууну кеңири сүрөттөйт. Окуялар баланын кабылдоосу аркылуу берилгендиктен, андагы сезимдер өтө жандуу жана ишенимдүү чыгат.",
      "Романдын башкы идеясы — элдин башынан өткөн тарыхый сыноолорду жана оор тагдырды жасалма кооздуксуз, чыныгы турмуштук чындык менен көрсөтүү. Мындагы «узак жол» түшүнүгү бир гана жолдун аралыгын эмес, тарыхый оор күндөрдү, жоготууларды, сабырдуулукту жана жашоо үчүн күрөштү билдирет. Автор баланын көзү аркылуу ошол доордогу адамдардын абалын, муктаждыктарын жана ички күчүн көрсөтүүгө умтулган.",
      "Мукай Элебаев бул романы менен окурманга өткөн замандын оор сабактарын унутпоону, адамдын ички дүйнөсүн терең түшүнүүнү жана элдин тарыхый тагдырын баалоону айткысы келген. «Узак жол» кыргыз прозасында реалисттик баяндоонун өнүгүшүнө чоң жол ачып, кийинки адабий чыгармаларга үлгү болгон маанилүү эмгек катары бааланат.",
    ],
  },
  {
    id: "poetry-translation",
    tab: "4. Ыр, котормо, согуш",
    badge: "04 / 04 · Чыгармачылык мурас",
    title: "Поэзия, аңгемелер, котормолор жана майдан жылдары",
    subtitle:
      "Кыргыз адабий тилин өнүктүрүү, дүйнөлүк классиканы которуу жана согуштагы эрдик",
    image: PHOTO_PORTRAIT,
    fallback: PHOTO_MOUNTAINS,
    photoCaption:
      "Мукай Элебаев — кыргыз тилинин көркөм мүмкүнчүлүгүн арттырган калемгер",
    paragraphs: [
      "Мукай Элебаев прозадан тышкары поэзия жана чакан проза жанрларында да жигердүү эмгектенген. Анын «Зарыгам» ырынан башталып, «Ырлар жыйнагы» (1931) жана «Майдан» (1933) сыяктуу жыйнактарында ошол мезгилдеги жаштардын умтулуулары, эмгекке болгон мамиле, жаңы турмушка болгон үмүт жана коомдук өзгөрүүлөр чагылдырылган. Аңгемелеринде турмуштук ар кандай кырдаалдар жана адамдардын мүнөзү ачылган.",
      "Жазуучунун дагы бир чоң эмгеги — көркөм котормо тармагы. Ал А. С. Пушкиндин, Л. Н. Толстойдун, Н. В. Гоголдун, М. Горькийдин жана Д. А. Фурмановдун чыгармаларын кыргыз тилине которуп, дүйнөлүк адабияттын үлгүлөрүн кыргыз окурмандарына жеткирген. Котормо иштери кыргыз адабий тилинин сөз байлыгын арттырып, жаңы көркөм каражаттардын калыптанышына өбөлгө түзгөн.",
      "Улуу Ата Мекендик согуш жылдарында Мукай Элебаев 1943-жылы өз ыктыяры менен майданга барып, Мекенди коргоого катышкан. Согуш оорчулугуна карабай ыр жазууну улантып, Мекенге болгон сүйүүнү жана жеңишке болгон ишенимди сактаган; 1944-жылдын 15-майында салгылашууда курман болуп, кыргыз адабиятынын тарыхында түбөлүк эсте калган.",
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
      // Браузер уруксат бербесе да ката чыкпайт
    }
  };

  return (
    <div className="page-shell">
      <header className="top-bar">
        <div className="brand-block">
          <span className="brand-pill">Кыргыз адабияты</span>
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

            <div className="story-paragraphs">
              {current.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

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
                Артка
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() =>
                  setActiveIdx((prev) => (prev + 1) % SLIDES.length)
                }
              >
                Кийинки бөлүм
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