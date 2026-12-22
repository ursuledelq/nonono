
const QUIZ = [
{name:"Muzika", icon:"music", q:[
 {l:1,q:"Atspėk dainą iš ištraukos.",a:"All I Want for Christmas Is You",w:["Santa Tell Me","Snowman","All I need for Christmas"],audio:{ytId:"yXQViqx6GMY",startSeconds:137,durationSeconds:10}},
 {l:1,q:"Atspėk dainą iš ištraukos.",a:"Let it snow! Let it snow! Let it snow!",w:["Let it go","Snowman","Snowy Snow Snow"],audio:{ytId:"Rnil5LyK_B0",startSeconds:25,durationSeconds:10}},
 {l:3,q:"Atspėk dainą iš ištraukos.",a:"Do They Know It’s Christmas?",w:["Christmas in Africa","Give Love on Christmas Day","Do You Hear What I Hear?"], audio:{ytId:"XsCbFpn7fDo",startSeconds:117,durationSeconds:10}},
 {l:2,q:"Atspėk dainą iš ištraukos.“",a:"It's the Most Wonderful Time of the Year",w:["The Holiday Season","Winter Wonderland","Christmas is Coming"], audio:{ytId:"9JQU_3Mx6xY",startSeconds:30,durationSeconds:10}},
 {l:2,q:"Atspėk dainą iš ištraukos.",a:"Feliz Navidad",w:["Los campanilleros","I Wanna Wish You a Merry Christmas","Cumbia de Navidad"], audio:{ytId:"vgqBeesWH1Y",startSeconds:21,durationSeconds:10}},
 {l:1,q:"Atspėk dainą iš ištraukos.",a:"Last Christmas",w:["Do They Know It’s Christmas?","All I Want for Christmas Is You","Jingle Bell Rock"],audio:{ytId:"E8gmARGvPlI",startSeconds:17,durationSeconds:10}}
]},
{name:"Filmai", icon:"film", q:[
 {l:1,q:"Kuris Kalėdinis filmas yra žiūrimiausias Anglijoje?",a:"Vienas namuose",w:["Elfas","Grinčas","Poliarinis ekspresas"]},
 {l:1,q:"Kuo vardu Grinčo šuo?",a:"Maksas",w:["Reksas","Volfis","Tobis"]},
 {l:2,q:"Į kurį miestą keliauja Badis ieškoti savo tėvo filme „Elfas“?",a:"Niu Jorką",w:["Čikagą","Bostoną","Filadelfiją"]},
 {l:2,q:"Kokia pravarde vadinama vagių pora, bandanti įsilaužti į Makalisterių namus, filme „Vienas namuose“?",a:"Šlapieji banditai",w:["Purvinieji plėšikai","Durų laužytojai","Auksiniai santechnikai"]},
 {l:3,q:"Iš ko buvo pagamintas Grinčo kostiumas?",a:"Jakų kailio",w:["Ožių plaukų","Alpakų vilnos","Kupranugario kailio"]},
 {l:3,q:"Kokia yra Jacko Skellingtono pravardė Helovino miestelyje, filme „Košmaras prieš Kalėdas“?",a:"Moliūgų karalius",w:["Kalėdų vaiduoklis","Skeletų valdovas","Meduolių princas"]}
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
{name:"Tradicijos", icon:"tree", q:[
 {l:1,q:"Ką mainais į dovanas vaikai Estijoje duoda Kalėdų Seneliui?",a:"Eilėraštį",w:["Žvakę","Sagą","Morką"]},
 {l:1,q:"Ką Suomiai valgo per Kalėdas?", img:"https://i.pinimg.com/736x/7d/54/ea/7d54ea1518c10a247a5b827555d5452b.jpg",a:"Ryžių košę",w:["Grikius","Keptą menkę","Raugintų kopūstų sriubą"]},
 {l:2,q:"Kas yra laikoma Kalėdų simboliu Graikijoje?",img:"https://i.pinimg.com/1200x/d7/0a/45/d70a45370954007372da2783d65c8ab1.jpg",a:"Laivai",w:["Krabai","Datulės","Švyturiai"]},
 {l:2,q:"Kas suvalgo nedorus vaikus per Kalėdas Islandijoje?", img:"https://i.pinimg.com/736x/30/37/be/3037bec3d13bbf3ee48eed8f8f1e3351.jpg",a:"Yule Katinas",w:["Yule Ožka","Yule Lapinas","Yule Kiaulė"]},
 {l:2,q:"Ką per Kalėdas degina Guatemaloje?", img:"https://i.pinimg.com/736x/44/a6/d8/44a6d8f6486c33dc16cd13eb5fde96b6.jpg",a:"Velnią",w:["Kėdes","Nesėkmes","Pinigus"]},
 {l:3,q:"Kas, anot danų, saugo namus per Kalėdas?", img:"https://i.pinimg.com/736x/cc/0e/b6/cc0eb6b712714271ff861c9a5967a669.jpg",a:"Nykštukai",w:["Kalnų ožys","Troliai","Jūrų arklys"]},
 {l:3,q:"Kaip vadinamos Kalėdinės mišios Portugalijoje?",img:"https://i.pinimg.com/736x/ba/c7/c2/bac7c22cd460a46976a93b9f4d511f97.jpg",a:"Gaidžio mišios",w:["Šuns mišios","Asilo mišios","Menkės mišios"]},
 {l:3,q:"Ką airiai palieka ant palangių prieš Kalėdas?",img:"https://i.pinimg.com/736x/3e/28/a6/3e28a6358eec77fdc8d2d91725f9ff87.jpg",a:"Raudonas žvakes",w:["Žąsies plunksnas","Nuluptus mandarinus","Obuolių pyragą"]}
]}, 
{name:"Istorija", icon:"glass", q:[
 {l:1,q:"Iš ko buvo pagaminta pirmoji Kalėdų eglė?",img:"https://i.pinimg.com/1200x/e3/9d/f2/e39df207befe40bc526d00d886c7a35a.jpg",a:"Žąsies plunksnų",w:["Kalakutų plunksnų","Palmės lapų","Figmedžių lapų"]},
 {l:1,q:"Iš kurio šventojo yra kildinamas Kalėdų Senelis?",a:"Šv. Mikalojus",w:["Šv. Petras","Šv. Jurgis","Šv. Pranciškus"]},
 {l:2,q:"Kuri šalis išrado kalėdines atvirutes?", img:"https://i.pinimg.com/736x/ed/8d/ce/ed8dce3f9218e5c60a436809daf23836.jpg",hintImg1:"https://assets.americanliterature.com/al/images/christmas-card/first-christmas-card.jpg",hintImg2:"https://birdspot.co.uk/wp-content/uploads/2025/04/victorian-dead-robin-christmas-card.jpg",a:"Anglija",w:["Vokietija","Švedija","Naujoji Zelandija"]},
 {l:2,q:"Kuri šalis 1647 m. buvo laikinai uždraudusi Kalėdų šventimą?", a:"Anglija", w:["Turkija","Japonija","Vokietija"]},
 {l:2,q:"Kuri šalis 1510 įrengė pirmąją pasaulyje miesto eglę?", a:"Latvija", w:["Vokietija","Švedija","Vengrija"]},
 {l:3,q:"Kas buvo karūnuotas imperatoriumi per Kalėdas?",a:"Karolis Didysis",w:["Julijus Cezaris","Napoleonas","Konstantinas"]},
 {l:3,q:"Kuri šalis pirmoji atnešė krikščioniškas Kalėdas į Japoniją?", img:"https://i.pinimg.com/736x/30/37/be/3037bec3d13bbf3ee48eed8f8f1e3351.jpg",a:"Portugalija",w:["Olandija","JAV","Persija"]}
]},
{name:"Knygos", icon:"book", q:[
 {l:1,q:"Kas parašė „Kalėdų giesmę“?",a:"Charles Dickens",w:["Jane Austen","Mark Twain","Lewis Carroll"]},
 {l:1,q:"Kurioje knygoje visada žiema, bet niekada nebūna Kalėdų?",a:"Narnijos kronikos",w:["Hobitas","Piteris Penas","Matilda"]},
 {l:2,q:"Kuris detektyvas tiria Kalėdų žąsies mįslę?",a:"Šerlokas Holmsas",w:["Arsenijus Lupenas","Erkiulis Puaro","Ogistas Diupenas"]},
 {l:2,q:"Kas parašė „Kaip Grinčas pavogė Kalėdas“?",a:"Dr. Seuss",w:["Roald Dahl","A. A. Milne","Maurice Sendak"]},
 {l:3,q:"Kuri knyga prasideda žodžiais: „Kalėdos nėra Kalėdos be dovanų“?",a:"Mažosios Moterys",w:["Narnijos kronikos","Pepė Ilgakojinė","Knygų vagilė"]}
]},
{name:"Statistika", icon:"chart", q:[
 {l:1,q:"Kuri šalis daugiausiai eksportuoja Kalėdinių eglučių?",a:"Danija",w:["Norvegija","JAV","Kinija"]},
 {l:1,q:"Ką Amerikiečiai dažniausiai vienas kitam dovanoja?",a:"Drabužius",w:["Dovanų kuponus","Žvejybos įrangą","Knygas"]},
 {l:2,q:"Kuri Jungtinės Amerikos valstija užaugina daugiausia Kalėdinių eglučių?",a:"Oregonas",w:["Ilinojus","Aliaska","Šiaurės Karolina"]},
 {l:2,q:"Kiek vidutiniškai žmonių susirenka prie vaišių stalo Jungtinėje Karalystėje",a:"7",w:["5","9","4"]},
 {l:2,q:"Kurioje Jungtinės Amerikos valstijoje šeimos daugiausiai išleidžia pinigų Kalėdinėms dovanoms",a:"Merilendas",w:["Oklahoma","Niu Jorkas","Mišiganas"]},
 {l:3,q:"Keliais procentais daugiau Starbuksas parduoda kavos Kalėdiniu laikotarpiu?",a:"20%",w:["5%","35%","10%"]}
]},
{name:"Sveikinimai", icon:"tree", q:[
 {l:1,q:"Kokia kalba yra šis sveikinimas?",img:"https://tse1.explicit.bing.net/th/id/OIP.G_0vuzJ72D1e-KFfGadTdgHaEo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",a:"Latvių",w:["Suomių","Estų","Prūsų"]},
 {l:1,q:"Kokia kalba yra šis sveikinimas?", img:"https://tse3.mm.bing.net/th/id/OIP.irgICbtPh5Jx3BZ6ZrjLBAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",a:"Ispanų",w:["Rumunų","Vokiečių","Prancūzų"]},
 {l:1,q:"Kokia kalba yra šis sveikinimas?", img:"https://www.shutterstock.com/image-photo/banner-text-joyeux-noel-french-260nw-2525254399.jpg",a:"Prancūzų",w:["Rumunų","Portugalų","Serbų"]},
 {l:2,q:"Kokia kalba yra šis sveikinimas?", img:"https://i.pinimg.com/736x/45/59/98/4559986dc2f8842931cb6434acff8d52.jpg",a:"Kroatų",w:["Lenkų","Bulgarų","Graikų"]},
 {l:2,q:"Kokia kalba yra šis sveikinimas?", img:"https://tse4.mm.bing.net/th/id/OIP.l-dzQjes3515hyPGvylF1wHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",a:"Vokiečių",w:["Danų","Švedų","Norvegų"]},
 {l:3,q:"Kokia kalba yra šis sveikinimas?", img:"https://tse1.mm.bing.net/th/id/OIP.Ga7u4FEbcnIeVgvdZnjAfAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",a:"Kinų",w:["Japonų","Korijiečių","Tailandiečių"]},
 {l:3,q:"Kokia kalba yra šis sveikinimas?", img:"https://thumbs.dreamstime.com/b/text-happy-new-year-russian-blurred-background-decorated-christmas-tree-golden-ball-bokeh-celebration-st-january-text-204839675.jpg",a:"Airių",w:["Baskų","Kreolų","Škotų"]}
]}
];
