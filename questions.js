
const QUIZ = [
{name:"Muzika", icon:"music", q:[
 {l:1,q:"Kas dainuoja „All I Want for Christmas Is You“?",a:"Mariah Carey",w:["Céline Dion","Whitney Houston","Madonna"]},
 {l:1,q:"Kas dainuoja „All I Want for Christmas Is You“?",a:"Mariah Carey",w:["Céline Dion","Whitney Houston","Madonna"]},
 {l:1,q:"Kas atliko „White Christmas“ – parduodamiausią singlą istorijoje?",a:"Bing Crosby",w:["Frank Sinatra","Elvis Presley","Dean Martin"]},
 {l:2,q:"Kokia grupė 1984 m. įrašė „Do They Know It’s Christmas?“",a:"Band Aid",w:["Live Aid","USA for Africa","Wham!"]},
 {l:2,q:"Kokia grupė 1984 m. įrašė „Do They Know It’s Christmas?“",a:"Band Aid",w:["Live Aid","USA for Africa","Wham!"]},
 {l:2,q:"Kas sukūrė baletą „Spragtukas“?",a:"Čaikovskis",w:["Stravinskis","Prokofjevas","Šopenas"]},
 {l:3,q:"Kurioje šalyje 1818 m. pirmą kartą nuskambėjo „Tyli naktis“?",a:"Austrijoje",w:["Vokietijoje","Šveicarijoje","Italijoje"]},
 {l:3,q:"Kurioje šalyje 1818 m. pirmą kartą nuskambėjo „Tyli naktis“?",a:"Austrijoje",w:["Vokietijoje","Šveicarijoje","Italijoje"]},
 {l:3,q:"Kuriais metais Dubline įvyko Hendelio „Mesijo“ premjera?",a:"1742",w:["1751","1720","1765"]}
]},
{name:"Filmai", icon:"film", q:[
 {l:1,q:"Kuriame filme berniukas gina namus nuo vagių per Kalėdas?",a:"Vienas namuose",w:["Elfas","Grinčas","Poliarinis ekspresas"]},
 {l:1,q:"Kuris aktorius suvaidino Badį filme „Elfas“?",a:"Will Ferrell",w:["Jim Carrey","Adam Sandler","Steve Carell"]},
 {l:1,q:"Kuris aktorius suvaidino Badį filme „Elfas“?",a:"Will Ferrell",w:["Jim Carrey","Adam Sandler","Steve Carell"]},
 {l:2,q:"Kaip vadinasi Grinčo šuo?",a:"Maksas",w:["Reksas","Badis","Tobis"]},
 {l:2,q:"Kaip vadinasi Grinčo šuo?",a:"Maksas",w:["Reksas","Badis","Tobis"]},
 {l:2,q:"Kokia yra pirmoji Kalėdų dovana filme „Poliarinis ekspresas“?",a:"Rogių varpelis",w:["Bilietas traukiniui","Sniego rutulys","Auksinis švilpukas"]},
 {l:3,q:"Kuriame 1983 m. filme Ralfis svajoja apie oro šautuvą?",a:"Kalėdų istorija",w:["Kalėdų atostogos","Gremlinai","Skrudžas"]},
 {l:3,q:"Kuriame 1983 m. filme Ralfis svajoja apie oro šautuvą?",a:"Kalėdų istorija",w:["Kalėdų atostogos","Gremlinai","Skrudžas"]},
 {l:3,q:"Kas dainuoja Džeko Skeletono dainas filme „Košmaras prieš Kalėdas“?",a:"Danny Elfman",w:["Chris Sarandon","Tim Burton","Henry Selick"]}
]},
{name:"Futbolas", icon:"ball", q:[
 {l:1,q:"Kuriam klubui priklauso ši kalėdinė reklama?",img:"Chels.png", hintImg1:"chels3.png",
hintImg2:"Chels2.png",a:"Chelsea",w:["Crystal palace","Chesterfield","Everton"]},
 {l:1,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"blues1.jpeg", hintImg1:"https://i.pinimg.com/736x/f6/03/85/f6038592b14d668f2016e1caeacfbe5a.jpg", hintImg2:"https://www.telegraph.co.uk/content/dam/football/2024/07/09/TELEMMGLPICT000383985651_17205448699290_trans_NvBQzQNjv4Bqaz9MAaTI7zCqHHyaOkoKeCO68Qh-i7ALQQvJchpr7LQ.jpeg?imwidth=680",a:"Everton",w:["Crystal Palace","Liverpool","Nottingham Forest"]},
 {l:1,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"milan.jpeg", hintImg1:"https://tse3.mm.bing.net/th/id/OIP.wt-DrUMtUdkRLb8J9GVIgwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", hintImg2:"https://media.diariopopular.com.ar/p/f2a56ec9ae72d38ef4e7cd4045c6d345/adjuntos/143/imagenes/008/267/0008267262/1140x0/smart/lautaro_3.jpg",a:"Inter Milan",w:["AC Milan","Como","Atalanta BC"]},
 {l:2,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"beti.jpg", hintImg1:"https://i.pinimg.com/736x/8c/ce/4b/8cce4b18dcf36397771a3ba21ba3ffce.jpg",
hintImg2:"nico.jpg",a:"Bilbao Athletic",w:["Atlético Madrid","AFC Bournemouth","Atlético Madrileño"]},
 {l:2,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"city.jpg", hintImg1:"https://thumbs.dreamstime.com/b/man-acting-like-animal-growling-snarling-clawing-62556410.jpg?w=360", 
  hintImg2:"https://i.pinimg.com/736x/c2/cc/58/c2cc58610b2eca04f8401e83ea174ac9.jpg" ,a:"Hull City",w:["Manchester City","Coventry City","Sunderland"]},
 {l:2,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"united.jpeg", hintImg1:"https://cdn.pixabay.com/photo/2017/10/24/18/17/rose-2885586_1280.jpg", hintImg2:"https://dailypost.ng/dp-img/1200x720/cms-api/media/file/Bruno%20Fernandes.jpg.jpg",a:"Manchester United",w:["Newcastle United","Leeds United","West Ham United"]},
 {l:3,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"niceone.jpg",hintImg1:"https://img.freepik.com/premium-photo/side-view-group-young-people-going-forward_252847-51383.jpg?w=1480" ,hintImg2:"https://www.upworthy.com/wp-content/uploads/sites/2/2026/12/beatles-1964-george-paul-john.jpg",a:"Liverpool",w:["Aston Villa","Brighton","Arsenal"]},
  {l:3,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"blancos1.jpeg", hintImg1:"https://i.scdn.co/image/ab6761610000e5eb47e91bd1a77228925e30b156", hintImg2:"https://i.pinimg.com/1200x/00/9e/f9/009ef909ac7955365f6e20ca75a54ab8.jpg",a:"Real Madrid",w:["Barcelona","Real Betis","Sevilla"]},
 {l:3,q:"Kuriam klubui priklauso šis kalėdinis šūkis?",img:"twas.jpeg", hintImg1:"https://2.bp.blogspot.com/_c-6rLAbrlvU/TAwR-EwPX-I/AAAAAAAABDs/46LNp9iUzAE/s1600/IMG_5723.JPG",hintImg2:"https://tse2.mm.bing.net/th/id/OIP.Q2FBp5sHauMEADDzfBrqygHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",a:"Arsenal",w:["AFC Bournemouth","Nottingham Forest","Fulham"]}
]},
{name:"Virtuvė", icon:"fork", q:[
 {l:1,q:"Koks itališkas saldus pyragas valgomas per Kalėdas?",a:"Panetonė",w:["Fokača","Čiabata","Grisinai"]},
 {l:1,q:"Koks itališkas saldus pyragas valgomas per Kalėdas?",a:"Panetonė",w:["Fokača","Čiabata","Grisinai"]},
 {l:1,q:"Koks paukštis dažniausiai kepamas britų Kalėdų stalui?",a:"Kalakutas",w:["Fazanas","Antis","Putpelė"]},
 {l:2,q:"Kiek patiekalų tradiciškai būna Kūčių stale?",a:"12",w:["7","9","14"]},
 {l:2,q:"Kiek patiekalų tradiciškai būna Kūčių stale?",a:"12",w:["7","9","14"]},
 {l:2,q:"Kuri greito maisto grandinė yra Kalėdų tradicija Japonijoje?",a:"KFC",w:["McDonald’s","Burger King","Subway"]},
 {l:3,q:"Koks portugalų žuvies patiekalas patiekiamas Kūčių vakarą?",a:"Bacalhau (sūdyta menkė)",w:["Sardinės ant grotelių","Jūros gėrybių ryžiai","Žuvienė"]},
 {l:3,q:"Kaip vadinamas Kūčių gėrimas, daromas iš aguonų?",a:"Aguonų pienas",w:["Kvasas","Midus","Gira"]},
 {l:3,q:"Kaip vadinamas Kūčių gėrimas, daromas iš aguonų?",a:"Aguonų pienas",w:["Kvasas","Midus","Gira"]}
]},
{name:"Tradicijos", icon:"tree", q:[
 {l:1,q:"Po kuo bučiuojamasi per Kalėdas?",a:"Amalu",w:["Eglės šaka","Žvake","Vainiku"]},
 {l:1,q:"Kurią dieną Kalėdas švenčia dauguma šalių?",a:"Gruodžio 25 d.",w:["Gruodžio 24 d.","Sausio 6 d.","Gruodžio 1 d."]},
 {l:2,q:"Kada minima Šv. Mikalojaus diena?",a:"Gruodžio 6 d.",w:["Gruodžio 25 d.","Gruodžio 13 d.","Gruodžio 31 d."]},
 {l:2,q:"Kurioje šalyje Sinterklaasas atplaukia garlaiviu iš Ispanijos?",a:"Nyderlanduose",w:["Belgijoje","Austrijoje","Danijoje"]},
 {l:3,q:"Ką Katalonijoje daro „Caga Tió“ rąstas?",a:"„Iškakoja“ dovanas",w:["Uždega Kalėdų ugnį","Sudeginamas vidurnaktį","Paslepia žvaigždę"]},
 {l:3,q:"Kiek Kalėdų vaikinų (Yule Lads) aplanko Islandijos vaikus?",a:"13",w:["12","9","24"]}
]},
{name:"Istorija", icon:"glass", q:[
 {l:1,q:"Iš ko buvo pagaminta pirmoji Kalėdų eglė?",a:"Žąsies plunksnų",w:["Kalakutų plunksnų","Palmės lapų","Figmedžių lapų"]},
 {l:1,q:"Iš kurio šventojo yra kildinamas Kalėdų Senelis?",a:"Šv. Mikalojus",w:["Šv. Petras","Šv. Jurgis","Šv. Pranciškus"]},
 {l:2,q:"Kuri šalis išrado kalėdines atvirutes?",a:"Anglija",w:["Vokietija","Švedija","Naujoji Zelandija"]},
 {l:2,q:"Kuri šalis 1647 m. buvo laikinai uždraudusi Kalėdų šventimą?", a:"Anglija", w:["Turkija","Japonija","Vokietija"]},
 {l:3,q:"Kas buvo karūnuotas imperatoriumi per Kalėdas?",a:"Karolis Didysis",w:["Julijus Cezaris","Napoleonas","Konstantinas"]},
 {l:3,q:"Kuri šalis pirmoji atnešė krikščioniškas Kalėdas į Japoniją?",a:"Portugalija",w:["Olandija","JAV","Persija"]}
]},
{name:"Knygos", icon:"book", q:[
 {l:1,q:"Kas parašė „Kalėdų giesmę“?",a:"Charles Dickens",w:["Jane Austen","Mark Twain","Lewis Carroll"]},
 {l:1,q:"Kurioje knygoje visada žiema, bet niekada nebūna Kalėdų?",a:"Narnijos kronikos",w:["Hobitas","Piteris Penas","Matilda"]},
 {l:2,q:"Kuris detektyvas tiria Kalėdų žąsies mįslę?",a:"Šerlokas Holmsas",w:["Arsenijus Lupenas","Erkiulis Puaro","Ogistas Diupenas"]},
 {l:2,q:"Kas parašė „Kaip Grinčas pavogė Kalėdas“?",a:"Dr. Seuss",w:["Roald Dahl","A. A. Milne","Maurice Sendak"]},
 {l:3,q:"Kuri knyga prasideda žodžiais: „Kalėdos nėra Kalėdos be dovanų“?",a:"Mažosios Moterys",w:["Narnijos kronikos","Pepė Ilgakojinė","Troliai Mumiai"]},
 {l:3,q:"-",a:"Clement Clarke Moore",w:["H. C. Andersen","H. W. Longfellow","Rudyard Kipling"]}
]},
{name:"Statistika", icon:"chart", q:[
 {l:1,q:"KLAUSIMAS 1",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:1,q:"KLAUSIMAS 2",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:2,q:"KLAUSIMAS 3",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:2,q:"KLAUSIMAS 4",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:3,q:"KLAUSIMAS 5",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:3,q:"KLAUSIMAS 6",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]}
]},
{name:"Eglutės", icon:"tree", q:[
 {l:1,q:"KLAUSIMAS 1",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:1,q:"KLAUSIMAS 2",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:1,q:"KLAUSIMAS 3",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:2,q:"KLAUSIMAS 4",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:2,q:"KLAUSIMAS 5",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:2,q:"KLAUSIMAS 6",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:3,q:"KLAUSIMAS 7",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:3,q:"KLAUSIMAS 8",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]},
 {l:3,q:"KLAUSIMAS 9",a:"Teisingas",w:["Neteisingas A","Neteisingas B","Neteisingas C"]}
]}
];
