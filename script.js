
// =====================================================
// წიგნის სამყარო — 3D READING WORLD
// Three.js + Interactive Educational Platform
// =====================================================

"use strict";

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const escapeHTML = value => String(value).replace(
    /[&<>"']/g,
    ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[ch]
);

// =====================================================
// 01. წიგნების ბიბლიოთეკა
// =====================================================

const books = [

    {
        id: "fox",
        title: "მელიას პატარა ფარანი",
        genre: "ზღაპარი",
        age: 6,
        level: 1,
        icon: "🦊",
        color: "#c68965",
        description: "ამბავი მეგობრობისა და სიკეთის შესახებ.",

        text: [
            "ერთხელ, დიდ ტყეში, პატარა მელია ცხოვრობდა. მას ლამაზი ყვითელი ფარანი ჰქონდა. ყოველ საღამოს მელია ფარანს ანთებდა და ტყეში სეირნობდა.",

            "ერთ დღეს მელიამ ბილიკზე პატარა ზღარბი დაინახა. ზღარბს სახლისკენ მიმავალი გზა დაეკარგა. ტყეში უკვე ბნელოდა და მას ეშინოდა.",

            "მელიამ ზღარბს გზა გაუნათა და სახლამდე მიაცილა. ზღარბმა მეგობარს მადლობა გადაუხადა.",

            "მელია მიხვდა, რომ სინათლე მაშინ არის ყველაზე ძვირფასი, როცა მას სხვასაც უზიარებ."
        ],

        words: {
            "ფარანი": "მოწყობილობა, რომელიც სიბნელეში გზას გვინათებს.",
            "ბილიკი": "ვიწრო გზა.",
            "ძვირფასი": "ის, რასაც ჩვენთვის დიდი მნიშვნელობა აქვს."
        },

        quiz: [
            ["რა ჰქონდა მელიას?", ["ფარანი", "ქოლგა", "ბურთი"], 0, "რით გაანათა მელიამ გზა?"],
            ["რატომ ეშინოდა ზღარბს?", ["სციოდა", "გზა დაეკარგა", "შიოდა"], 1, "გაიხსენე ზღარბის პრობლემა."],
            ["რას გვასწავლის ამბავი?", ["მარტო ყოფნას", "დამალვას", "სხვების დახმარებას"], 2, "დაფიქრდი მელიას საქციელზე."]
        ],

        drawing: "დახატე მელია და ზღარბი განათებულ ტყეში.",

        cross: [
            ["ფარანი", "რით გაანათა მელიამ გზა?"],
            ["მელია", "ამბის მთავარი პერსონაჟი."],
            ["ბილიკი", "ვიწრო გზა ტყეში."]
        ]
    },

    {
        id: "seed",
        title: "ერთი პატარა თესლი",
        genre: "ბუნება და მეცნიერება",
        age: 6,
        level: 1,
        icon: "🌱",
        color: "#579c82",
        description: "აღმოაჩინე მცენარის ზრდის საიდუმლო.",

        text: [
            "ნინომ პატარა თესლი ქოთანში ჩადო. მან მიწას წყალი დაუსხა და ქოთანი ფანჯარასთან დადგა.",

            "რამდენიმე დღის შემდეგ მიწიდან პატარა მწვანე ღერო გამოჩნდა. ნინო ძალიან გახარებული იყო.",

            "ის მცენარეს რწყავდა და აკვირდებოდა, როგორ იზრდებოდა მისი ფოთლები.",

            "ნინომ გაიგო, რომ მცენარეს ზრდისთვის წყალი, ჰაერი, სინათლე და შესაფერისი სითბო სჭირდება."
        ],

        words: {
            "თესლი": "მცენარის ნაწილი, რომლისგანაც ახალი მცენარე შეიძლება გაიზარდოს.",
            "ღერო": "მცენარის ნაწილი, რომელსაც ფოთლები ეყრდნობა.",
            "ქოთანი": "ჭურჭელი, რომელშიც მცენარეს ვრგავთ."
        },

        quiz: [
            ["სად ჩადო ნინომ თესლი?", ["ჩანთაში", "ქოთანში", "ყუთში"], 1, "გაიხსენე მცენარის ჭურჭელი."],
            ["რა გამოჩნდა მიწიდან?", ["ღერო", "ქვა", "პეპელა"], 0, "ეს მცენარის ნაწილია."],
            ["რა სჭირდება მცენარეს?", ["სათამაშო", "ტკბილეული", "წყალი და სინათლე"], 2, "გაიხსენე, როგორ ზრუნავდა ნინო მცენარეზე."]
        ],

        drawing: "დახატე მცენარის ზრდის სამი ეტაპი.",

        cross: [
            ["თესლი", "რისგან შეიძლება გაიზარდოს მცენარე?"],
            ["ღერო", "მცენარის საყრდენი ნაწილი."],
            ["წყალი", "რას უსხამდა ნინო მცენარეს?"]
        ]
    },

    {
        id: "rain",
        title: "წვიმის პატარა მუსიკა",
        genre: "ლექსი",
        age: 6,
        level: 1,
        icon: "🌈",
        color: "#739bce",
        description: "ბუნების ფერები და ხმები.",

        text: [
            "ფანჯარაზე წვეთი ცეკვავს,\nტყეში ფოთოლი ირხევა,\nწვიმა თავის ამბავს ჰყვება,\nმიწა წყლით ივსება.",

            "გუბე ცაში ღრუბელს ხედავს,\nქარი ჩუმად დაქრის,\nპატარა ჩიტი ტოტზე ზის,\nწვიმის სიმღერას უსმენს.",

            "მზე გამოჩნდა ღრუბლებიდან,\nცა ფერებით აივსო,\nცისარტყელამ გაიღიმა,\nყველა ბავშვი გაახარა."
        ],

        words: {
            "გუბე": "მიწაზე დაგროვებული წყალი.",
            "ღრუბელი": "ცაში არსებული წყლის წვეთებისა და ყინულის კრისტალების ერთობლიობა.",
            "ცისარტყელა": "ფერადი რკალი, რომელიც წყლის წვეთებში სინათლის გავლის შედეგად ჩნდება."
        },

        quiz: [
            ["რა ცეკვავს ფანჯარაზე?", ["ფოთოლი", "წვეთი", "ჩიტი"], 1, "წაიკითხე პირველი სტრიქონი."],
            ["სად ზის ჩიტი?", ["ტოტზე", "მიწაზე", "ქვაზე"], 0, "გაიხსენე მეორე სტროფი."],
            ["რა გამოჩნდა ბოლოს?", ["მთვარე", "თოვლი", "ცისარტყელა"], 2, "მას ბევრი ფერი აქვს."]
        ],

        drawing: "დახატე წვიმიანი დღე და ფერადი ცისარტყელა.",

        cross: [
            ["წვიმა", "რა მოდის ციდან წვეთების სახით?"],
            ["ღრუბელი", "რა ჩანს წვიმის დროს ცაზე?"],
            ["ჩიტი", "ვინ ზის ტოტზე?"]
        ]
    },

    {
        id: "map",
        title: "რუკა ძველ ბიბლიოთეკაში",
        genre: "თავგადასავალი",
        age: 9,
        level: 2,
        icon: "🗺️",
        color: "#b69865",
        description: "იდუმალი რუკა და ორი მეგობრის აღმოჩენა.",

        text: [
            "მარიამი და საბა სოფლის ბიბლიოთეკაში ხშირად დადიოდნენ. ერთ დღეს მათ ძველ წიგნში დაკეცილი ფურცელი აღმოაჩინეს. ფურცელზე სოფლის რუკა იყო დახატული.",

            "რუკის ერთ კუთხეში პატარა ვარსკვლავი ჩანდა. მეგობრებმა გადაწყვიტეს გაერკვიათ, რას ნიშნავდა ეს უცნაური ნიშანი.",

            "ბიბლიოთეკარმა უამბო, რომ რუკა მრავალი წლის წინ ერთ-ერთ მოსწავლეს შეექმნა. ბავშვები რუკაზე დატანილ გზას გაუყვნენ და ძველ მუხასთან ხის ყუთი იპოვეს.",

            "ყუთში წერილები და სოფლის ძველი ფოტოები ეწყო. წერილებში ბავშვები საკუთარ ოცნებებსა და ყოველდღიურ ცხოვრებაზე წერდნენ.",

            "მეგობრებმა აღმოჩენილი ნივთები ბიბლიოთეკარს მიუტანეს და გამოფენის მოწყობა გადაწყვიტეს.",

            "მათ გაიაზრეს, რომ ნამდვილი განძი ყოველთვის ოქრო არ არის. ზოგჯერ ყველაზე მნიშვნელოვანი წარსულის ისტორიების აღმოჩენაა."
        ],

        words: {
            "რუკა": "ადგილის გამოსახულება, რომელიც გზის პოვნაში გვეხმარება.",
            "განძი": "განსაკუთრებული მნიშვნელობის მქონე ძვირფასი ნივთები.",
            "გამოფენა": "ნივთებისა და ნამუშევრების სხვებისთვის წარდგენა."
        },

        quiz: [
            ["სად იპოვეს რუკა?", ["ძველ წიგნში", "მდინარეში", "სკოლის ეზოში"], 0, "სად დადიოდნენ მეგობრები?"],
            ["რა იყო ყუთში?", ["ოქრო", "წერილები და ფოტოები", "სათამაშოები"], 1, "ყუთში წარსულის ამბები ინახებოდა."],
            ["რა აღმოჩნდა ნამდვილი განძი?", ["ფული", "ყუთი", "წარსულის ისტორიები"], 2, "დაფიქრდი ტექსტის მთავარ სათქმელზე."]
        ],

        drawing: "შექმენი საიდუმლო რუკა და მონიშნე განძისკენ მიმავალი გზა.",

        cross: [
            ["რუკა", "რა აღმოაჩინეს ძველ წიგნში?"],
            ["განძი", "განსაკუთრებული ღირებულების მქონე აღმოჩენა."],
            ["წერილი", "რას კითხულობდნენ ბავშვები?"]
        ]
    },

    {
        id: "friends",
        title: "სკამი ორი მეგობრისთვის",
        genre: "რეალური ამბავი",
        age: 9,
        level: 2,
        icon: "🤝",
        color: "#bf83a1",
        description: "მეგობრობაზე შექმნილი გამოგონილი ცხოვრებისეული ამბავი.",

        text: [
            "ანდრია ახალ სკოლაში გადავიდა. პირველ დღეებში ის ძალიან მორცხვი იყო. შესვენებაზე ყველა ბავშვი თამაშობდა, ანდრია კი სკამზე მარტო იჯდა.",

            "ერთ დღეს სალომემ შეამჩნია, რომ ანდრია მოწყენილი იყო. გოგონა მის გვერდით დაჯდა და ჰკითხა, რა თამაშები უყვარდა.",

            "თავდაპირველად ანდრია ცოტას ლაპარაკობდა, მაგრამ მალე აღმოჩნდა, რომ ორივეს ხატვა და თავსატეხების ამოხსნა მოსწონდა.",

            "მეორე დღეს სალომემ ფერადი ფანქრები მოიტანა. ბავშვებმა ერთად დახატეს დიდი ქალაქი, რომელშიც ყველას საკუთარი სახლი ჰქონდა.",

            "ანდრია თანდათან უფრო თავდაჯერებული გახდა და სხვა თანაკლასელებთანაც დაიწყო ურთიერთობა.",

            "სალომე მიხვდა, რომ ზოგჯერ ადამიანის დასახმარებლად საკმარისია ყურადღება და ერთი კეთილი სიტყვა."
        ],

        words: {
            "მორცხვი": "ადამიანი, რომელსაც ზოგჯერ უჭირს სხვებთან თავისუფლად საუბარი.",
            "თავდაჯერებული": "ადამიანი, რომელსაც საკუთარი შესაძლებლობების სჯერა.",
            "ურთიერთობა": "ადამიანების ერთმანეთთან დაკავშირება და კომუნიკაცია."
        },

        quiz: [
            ["რატომ იჯდა ანდრია მარტო?", ["ახალი იყო და მორცხვობდა", "ხატავდა", "ავტობუსს ელოდა"], 0, "გაიხსენე მისი პირველი დღეები სკოლაში."],
            ["რა უყვარდა ორივეს?", ["ცურვა", "ხატვა და თავსატეხები", "სიმღერა"], 1, "მათ საერთო ინტერესები აღმოაჩინეს."],
            ["როგორ დაეხმარა სალომე?", ["საჩუქარი უყიდა", "მარტო დატოვა", "ყურადღება გამოიჩინა"], 2, "რატომ დაჯდა სალომე მის გვერდით?"]
        ],

        drawing: "დახატე, როგორ დაეხმარებოდი ახალ თანაკლასელს.",

        cross: [
            ["მეგობარი", "ადამიანი, რომელიც შენ გვერდითაა."],
            ["სკამი", "სად იჯდა ანდრია?"],
            ["ფანქარი", "რით ხატავდნენ ბავშვები?"]
        ]
    },

    {
        id: "shadow",
        title: "ჩრდილის საიდუმლო",
        genre: "ბუნება და მეცნიერება",
        age: 9,
        level: 2,
        icon: "☀️",
        color: "#c4a365",
        description: "რატომ იცვლება ჩრდილი დღის განმავლობაში?",

        text: [
            "ერთ დილას ლუკა სკოლაში მიდიოდა, როდესაც თავისი გრძელი ჩრდილი შეამჩნია. შუადღისას კი მისი ჩრდილი გაცილებით მოკლე გამხდარიყო.",

            "მასწავლებელმა ლუკას აუხსნა, რომ სინათლე სწორ ხაზებად ვრცელდება. როდესაც გაუმჭვირვალე სხეული სინათლეს გზას უღობავს, მის უკან ჩრდილი წარმოიქმნება.",

            "დილით და საღამოს მზე ცაზე შედარებით დაბლა ჩანს, ამიტომ ჩრდილი გრძელია. შუადღისას მზე უფრო მაღლაა და ჩრდილიც მოკლდება.",

            "ლუკამ სახლში ექსპერიმენტი ჩაატარა. მაგიდაზე სათამაშო დადო და სხვადასხვა მხრიდან ფარანი მიანათა.",

            "მან აღმოაჩინა, რომ სინათლის წყაროს მდებარეობის შეცვლისას ჩრდილიც იცვლებოდა."
        ],

        words: {
            "გაუმჭვირვალე": "სხეული, რომელიც სინათლეს თავის გავლით არ ატარებს.",
            "ექსპერიმენტი": "ცდა, რომელიც გარკვეული მოვლენის შესწავლაში გვეხმარება.",
            "ჩრდილი": "სივრცე, რომელსაც სხეული სინათლის პირდაპირი გავრცელებისგან ფარავს."
        },

        quiz: [
            ["როდის იყო ჩრდილი უფრო გრძელი?", ["შუადღისას", "დილით", "არასოდეს"], 1, "გაიხსენე ამბის დასაწყისი."],
            ["როდის წარმოიქმნება ჩრდილი?", ["როცა სხეული სინათლეს გზას უღობავს", "როცა ქარი ქრის", "როცა წვიმს"], 0, "დაფიქრდი სინათლის გავრცელებაზე."],
            ["რა გამოიყენა ლუკამ?", ["წყალი", "თესლი", "ფარანი და სათამაშო"], 2, "გაიხსენე ექსპერიმენტი."]
        ],

        drawing: "დახატე ადამიანის ჩრდილი დილით და შუადღისას.",

        cross: [
            ["ჩრდილი", "რა წარმოიქმნება სინათლის დაბრკოლებისას?"],
            ["სინათლე", "რის გავრცელებას უშლის ხელს გაუმჭვირვალე სხეული?"],
            ["ფარანი", "რა გამოიყენა ლუკამ ექსპერიმენტში?"]
        ]
    },

    {
        id: "river",
        title: "მდინარის ხმა",
        genre: "თავგადასავალი",
        age: 11,
        level: 3,
        icon: "🏞️",
        color: "#559da1",
        description: "მოგზაურობა, რომელმაც თეკლას ბუნების მიმართ დამოკიდებულება შეუცვალა.",

        text: [
            "ზაფხულის არდადეგებზე თეკლა ბებიასთან სოფელში გაემგზავრა. ყველაზე მეტად მდინარის ნაპირზე სეირნობა უყვარდა. მდინარის ხმა მას სიმშვიდეს ჰგვრიდა და ბავშვობის ბედნიერ დღეებს ახსენებდა.",

            "ერთ დილით თეკლამ შენიშნა, რომ მის საყვარელ ადგილას პლასტმასის ბოთლები, პარკები და სხვადასხვა ნარჩენი დაგროვებულიყო. ის გაოცდა, როგორ შეიძლებოდა ასეთი ლამაზი ადგილი ასე შეცვლილიყო.",

            "ბებიამ აუხსნა, რომ ბუნებაში გადაყრილი ნარჩენები მხოლოდ გარემოს იერსახეს არ აზიანებს. ისინი საფრთხეს უქმნის მდინარეში მცხოვრებ ორგანიზმებსაც.",

            "თეკლამ გადაწყვიტა, პრობლემის შესახებ მეგობრებთან ესაუბრა. ზოგიერთმა თქვა, რომ მდინარის დასუფთავებას აზრი არ ჰქონდა, რადგან ადამიანები ნარჩენებს ისევ დაყრიდნენ.",

            "თეკლა მათ მოსაზრებას ნაწილობრივ დაეთანხმა. მან გაიაზრა, რომ ერთჯერადი დასუფთავება საკმარისი არ იქნებოდა. ამიტომ მეგობრებთან ერთად საინფორმაციო შეხვედრა დაგეგმა და უფროსების დახმარებით მდინარის უსაფრთხო მონაკვეთი დაასუფთავა.",

            "თავდაპირველად მათ მხოლოდ რამდენიმე ადამიანი შეუერთდა. მოგვიანებით ინიციატივით სოფლის სხვა მცხოვრებლებიც დაინტერესდნენ.",

            "თეკლა მიხვდა, რომ გარემოზე ზრუნვა მხოლოდ ერთი ადამიანის პასუხისმგებლობა არ არის. ცვლილება მაშინ ხდება უფრო მდგრადი, როცა ადამიანები საერთო პრობლემის გადაჭრაში ერთად მონაწილეობენ."
        ],

        words: {
            "ინიციატივა": "საკუთარი სურვილით დაწყებული მოქმედება.",
            "მდგრადი": "ის, რაც ხანგრძლივად შეიძლება გაგრძელდეს.",
            "პასუხისმგებლობა": "საკუთარი მოქმედებებისა და მათი შედეგების გააზრება."
        },

        quiz: [
            ["რა პრობლემა აღმოაჩინა თეკლამ?", ["მდინარის დაბინძურება", "წყლის დაშრობა", "ხიდის დაზიანება"], 0, "გაიხსენე ნაპირზე დაგროვებული ნარჩენები."],
            ["რატომ არ იყო საკმარისი ერთჯერადი დასუფთავება?", ["წყალი ცივი იყო", "დაბინძურება შეიძლებოდა განმეორებულიყო", "არავის ჰქონდა დრო"], 1, "დაფიქრდი პრობლემის მიზეზზე."],
            ["რა არის მთავარი იდეა?", ["გარემოს დაცვა მხოლოდ უფროსების საქმეა", "ნარჩენები უვნებელია", "საერთო მოქმედება ცვლილებას უწყობს ხელს"], 2, "გაიხსენე სოფლის მცხოვრებლების მონაწილეობა."]
        ],

        drawing: "შექმენი გარემოსდაცვითი პლაკატი მდინარის დასაცავად.",

        cross: [
            ["მდინარე", "რისი დაცვა გადაწყვიტა თეკლამ?"],
            ["ნარჩენი", "გადაყრილი, გამოუყენებელი ნივთი."],
            ["ბუნება", "გარემო, რომლის დაცვაც მნიშვნელოვანია."]
        ]
    },

    {
        id: "stars",
        title: "წერილი ვარსკვლავებს",
        genre: "ფანტასტიკა",
        age: 11,
        level: 3,
        icon: "🪐",
        color: "#7567b4",
        description: "რა მოხდებოდა, ჩვენი სიტყვები შორეულ კოსმოსს რომ მისწვდომოდა?",

        text: [
            "სანდროს ბავშვობიდან უყვარდა ვარსკვლავებით მოჭედილი ცის ყურება. მას აინტერესებდა, არსებობდნენ თუ არა სხვა პლანეტებზე არსებები, რომლებიც სამყაროს მის მსგავსად აკვირდებოდნენ.",

            "ერთ საღამოს, როდესაც ტელესკოპით ცას აკვირდებოდა, უცნაური იდეა მოუვიდა. გადაწყვიტა დედამიწის შესახებ წერილი დაეწერა წარმოსახვითი კოსმოსური მოგზაურისთვის.",

            "თავდაპირველად აღწერა დედამიწის ოკეანეები, ტყეები, მთები და ქალაქები. შემდეგ ადამიანების შესახებ დაწერა.",

            "ადამიანები განსხვავებულ ენებზე საუბრობენ და განსხვავებული შეხედულებები აქვთ. მიუხედავად ამისა, ბევრ მათგანს აერთიანებს სურვილი, იცხოვროს მშვიდობიან და უსაფრთხო სამყაროში.",

            "სანდროს წარმოსახვაში წერილი სინათლის სხივად გადაიქცა და შორეულ პლანეტაზე გაფრინდა.",

            "იქ მცხოვრებმა წარმოსახვითმა არსებებმა წერილი წაიკითხეს და საპასუხოდ ერთი შეკითხვა გამოუგზავნეს: თუ თქვენს პლანეტაზე მშვიდობა ყველას სურს, რატომ გიჭირთ ზოგჯერ ერთმანეთის გაგება?",

            "სანდრო დიდხანს ფიქრობდა. მიხვდა, რომ ადამიანებს ერთმანეთის მოსმენა, განსხვავებების პატივისცემა და თანამშრომლობა სჭირდებოდათ."
        ],

        words: {
            "ტელესკოპი": "ხელსაწყო, რომელიც შორეულ ობიექტებზე დაკვირვებაში გვეხმარება.",
            "კოსმოსი": "სამყარო დედამიწის ატმოსფეროს მიღმა.",
            "თანამშრომლობა": "ადამიანების ერთობლივი მოქმედება საერთო მიზნისთვის."
        },

        quiz: [
            ["რატომ დაწერა სანდრომ წერილი?", ["დავალება ჰქონდა", "დედამიწის შესახებ სურდა მოეყოლა", "თანაკლასელს ეძებდა"], 1, "გაიხსენე მისი ინტერესი კოსმოსის მიმართ."],
            ["რაზე დააფიქრა მიღებულმა შეკითხვამ?", ["ურთიერთგაგებაზე", "ტელესკოპზე", "ვარსკვლავების რაოდენობაზე"], 0, "გაიხსენე შეკითხვა მშვიდობაზე."],
            ["რომელი აზრი შეესაბამება ტექსტს?", ["ყველა ერთნაირი უნდა იყოს", "განსხვავებები ყოველთვის პრობლემაა", "განსხვავებულ ადამიანებს შეუძლიათ თანამშრომლობა"], 2, "დაფიქრდი ამბის დასასრულზე."]
        ],

        drawing: "დახატე წარმოსახვითი პლანეტა და შექმენი მშვიდობის სიმბოლო.",

        cross: [
            ["კოსმოსი", "სად იმოგზაურა წარმოსახვითმა წერილმა?"],
            ["წერილი", "რა დაწერა სანდრომ?"],
            ["მშვიდობა", "რა სურვილი აერთიანებდა ადამიანებს?"]
        ]
    },

    {
        id: "bridge",
        title: "ხიდი ორ სოფელს შორის",
        genre: "რეალური ამბავი",
        age: 11,
        level: 3,
        icon: "🌉",
        color: "#b18a72",
        description: "გამოგონილი ცხოვრებისეული ამბავი თანამშრომლობის შესახებ.",

        text: [
            "ორ პატარა სოფელს შორის მდინარე მიედინებოდა. მრავალი წლის განმავლობაში სოფლების მცხოვრებლები ერთმანეთს ძველი ხის ხიდით უკავშირდებოდნენ. ძლიერი წვიმების შემდეგ ხიდი დაზიანდა.",

            "ადამიანებს ერთმანეთთან მისასვლელად გრძელი გზის გავლა უწევდათ. პრობლემა განსაკუთრებით მოსწავლეებსა და ხანდაზმულ ადამიანებს შეეხო.",

            "სოფლების წარმომადგენლები შეხვედრაზე შეიკრიბნენ. ერთ ნაწილს ძველი ხიდის აღდგენა სურდა, მეორე ნაწილი კი ახალი ხიდის აშენებას ემხრობოდა.",

            "შეხვედრის დროს განსხვავებულმა მოსაზრებებმა კამათი გამოიწვია. ადამიანები ერთმანეთს ნაკლებად უსმენდნენ.",

            "ერთ-ერთმა მოსწავლემ, ანამ, ყველას შესთავაზა, ჯერ დაესახელებინათ, რა იყო მათთვის ყველაზე მნიშვნელოვანი.",

            "აღმოჩნდა, რომ ყველას უსაფრთხო, მოსახერხებელი და ხანგრძლივი დროით გამოსაყენებელი ხიდი სურდა.",

            "სპეციალისტებთან კონსულტაციის შემდეგ მცხოვრებლებმა სხვადასხვა შესაძლებლობა განიხილეს. მათ ყურადღება გაამახვილეს უსაფრთხოებაზე, ხარჯებსა და გარემოზე ზემოქმედებაზე.",

            "ისინი მიხვდნენ, რომ თანამშრომლობა საკუთარი აზრის უარყოფას არ ნიშნავს. ის გულისხმობს განსხვავებული შეხედულებების მოსმენას და საერთო გამოსავლის მოძიებას.",

            "ანა კი ხშირად ფიქრობდა, რომ ზოგჯერ ადამიანებს შორის ხიდის აშენება უფრო მნიშვნელოვანია, ვიდრე მდინარეზე ხიდის გადება."
        ],

        words: {
            "კონსულტაცია": "სპეციალისტთან რჩევის მისაღებად საუბარი.",
            "წარმომადგენელი": "ადამიანი, რომელიც სხვების ინტერესებს გამოხატავს.",
            "ზემოქმედება": "გავლენა, რომელსაც ერთი მოვლენა მეორეზე ახდენს."
        },

        quiz: [
            ["რატომ შეიკრიბნენ მცხოვრებლები?", ["დღესასწაულისთვის", "ხიდის პრობლემის გადასაჭრელად", "სკოლის ასაშენებლად"], 1, "გაიხსენე წვიმის შედეგი."],
            ["რა შესთავაზა ანამ?", ["საერთო საჭიროებების დასახელება", "შეხვედრის შეწყვეტა", "სოფლის დატოვება"], 0, "როგორ დაეხმარა ანა მონაწილეებს?"],
            ["რას ნიშნავს ბოლო წინადადება?", ["ყველა მდინარეს ხიდი სჭირდება", "ხიდი აუცილებლად ხის უნდა იყოს", "ურთიერთგაგება ადამიანებს ერთმანეთთან აკავშირებს"], 2, "დაფიქრდი ხიდის გადატანით მნიშვნელობაზე."]
        ],

        drawing: "დახატე მეგობრობის ხიდი და მასზე თანამშრომლობისთვის მნიშვნელოვანი სიტყვები დაწერე.",

        cross: [
            ["ხიდი", "რა აკავშირებდა ორ სოფელს?"],
            ["სოფელი", "დასახლებული ადგილი."],
            ["მიზანი", "რის გარშემო გაერთიანდნენ ადამიანები?"]
        ]
    }

];

// =====================================================
// 02. მონაცემები და მდგომარეობა
// =====================================================

const levelNames = {
    1: "მარტივი",
    2: "საშუალო",
    3: "რთული"
};

const ageNames = {
    6: "6–8",
    9: "9–10",
    11: "11–13"
};

const characters = {
    fox: { icon: "🦊", name: "ფიფო", color: 0xe68e48 },
    bear: { icon: "🐻", name: "ბუბუ", color: 0xad805c },
    rabbit: { icon: "🐰", name: "ლილუ", color: 0xe3c9d7 },
    owl: { icon: "🦉", name: "ოლივო", color: 0xa88a6b },
    cat: { icon: "🐱", name: "მილო", color: 0xe8c27a },
    panda: { icon: "🐼", name: "პიპო", color: 0xece7dd }
};

const accessoryIcons = {
    none: "",
    hat: "🎩",
    glasses: "👓",
    scarf: "🧣",
    bag: "🎒"
};

const rewards = [
    { icon: "🔎", title: "აზრების მკვლევარი" },
    { icon: "🎨", title: "პატარა შემოქმედი" },
    { icon: "📘", title: "სიტყვების მაძიებელი" }
];

const STORAGE_KEY = "book-world-3d-v1";

function freshReadingSettings() {
    return {
        size: 22,
        line: 1.9,
        theme: "cream",
        font: "regular",
        spacing: false,
        bold: false
    };
}

function freshState() {
    return {
        read: [],
        tasks: {},
        favorites: [],
        persist: false,
        character: "fox",
        accessory: "none",
        environment: "day",
        reduceMotion: false,
        showNames: true,
        quality: "medium",
        reading: freshReadingSettings()
    };
}

let state = freshState();

try {
    const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    );

    if (saved?.persist === true) {

        const ids = books.map(b => b.id);

        state.persist = true;

        state.read = [...new Set(
            Array.isArray(saved.read)
                ? saved.read.filter(id => ids.includes(id))
                : []
        )];

        state.favorites = [...new Set(
            Array.isArray(saved.favorites)
                ? saved.favorites.filter(id => ids.includes(id))
                : []
        )];

        for (const id of ids) {
            if (Array.isArray(saved.tasks?.[id])) {
                state.tasks[id] = [...new Set(
                    saved.tasks[id].filter(n => [0, 1, 2].includes(n))
                )];
            }
        }

        if (Object.hasOwn(characters, saved.character)) {
            state.character = saved.character;
        }

        if (Object.hasOwn(accessoryIcons, saved.accessory)) {
            state.accessory = saved.accessory;
        }

        if (["day", "sunset", "night"].includes(saved.environment)) {
            state.environment = saved.environment;
        }

        if (["low", "medium", "high"].includes(saved.quality)) {
            state.quality = saved.quality;
        }

        state.reduceMotion = saved.reduceMotion === true;
        state.showNames = saved.showNames !== false;

        const r = saved.reading || {};

        state.reading.size = Math.max(
            16, Math.min(36, Number(r.size) || 22)
        );

        state.reading.line = Math.max(
            1.4, Math.min(2.8, Number(r.line) || 1.9)
        );

        if (["cream", "mint", "lavender", "dark", "white"].includes(r.theme)) {
            state.reading.theme = r.theme;
        }

        if (["regular", "classic", "simple"].includes(r.font)) {
            state.reading.font = r.font;
        }

        state.reading.bold = r.bold === true;
        state.reading.spacing = r.spacing === true;
    }

} catch (error) {
    console.warn("ადგილობრივი პროგრესი ვერ ჩაიტვირთა.");
}

let currentBook = null;
let activeTask = 0;
let currentPanel = null;
let previousFocus = null;

let selectedAge = "all";
let selectedGenre = "all";
let favoritesOnly = false;

let selectedCharacter = state.character;
let selectedAccessory = state.accessory;

let quizDrafts = {};
let crosswordDrafts = {};
let drawingDrafts = {};

let artworks = [];

let toastTimer;

function saveState() {
    try {
        if (state.persist) {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(state)
            );
        } else {
            localStorage.removeItem(STORAGE_KEY);
        }
    } catch (error) {
        notify("პროგრესი მხოლოდ ამ სესიაში დარჩება.");
    }
}

function notify(message, icon = "✦") {

    $("#toastIcon").textContent = icon;
    $("#toastMessage").textContent = message;
    $("#toast").hidden = false;

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        $("#toast").hidden = true;
    }, 3500);
}

function feedback(element, message, warning = false) {

    element.hidden = false;
    element.textContent = message;

    element.classList.toggle("warn", warning);
}

function completedTasks(id) {
    return state.tasks[id] || [];
}

function totalTasks() {
    return books.reduce(
        (sum, book) => sum + completedTasks(book.id).length,
        0
    );
}

// =====================================================
// 03. ფანჯრების მართვა
// =====================================================

function openPanel(id) {

    const panel = document.getElementById(id);

    if (!panel) return;

    if (!currentPanel) {
        previousFocus = document.activeElement;
    }

    $$(".world-panel").forEach(p => {
        p.hidden = true;
    });

    currentPanel = panel;

    $("#modalBackdrop").hidden = false;

    $("#worldApp").inert = true;
    $("#settingsButton").inert = true;

    panel.hidden = false;

    $$(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.open === id
        );
    });

    if (id === "libraryPanel") renderBooks();

    if (id === "trainPanel") renderTrain();

    if (id === "museumPanel") renderMuseum();

    if (id === "avatarPanel") {
        selectedCharacter = state.character;
        selectedAccessory = state.accessory;
        updateAvatarPreview();
    }

    if (id === "parentPanel") {
        $("#saveProgressLocally").checked = state.persist;
    }

    if (id === "settingsPanel") syncSettings();

    const content = panel.querySelector(".panel-content");

    if (content) content.scrollTop = 0;

    panel.querySelector("button")?.focus();
}

function closePanel() {

    $$(".world-panel").forEach(panel => {
        panel.hidden = true;
        panel.inert = false;
    });

    $("#modalBackdrop").hidden = true;

    $("#worldApp").inert = false;
    $("#settingsButton").inert = false;

    currentPanel = null;

    $$(".nav-item").forEach(b => {
        b.classList.remove("active");
    });

    $("#worldHome").classList.add("active");

    previousFocus?.focus();

    previousFocus = null;
}

$("#modalBackdrop").onclick = closePanel;

$("#closeWelcome").onclick = () => {
    $("#welcomeCard").hidden = true;
};

$("#worldHome").onclick = () => {
    closePanel();
    resetCameraView();
};

document.addEventListener("keydown", event => {

    const rewardOpen = !$("#rewardPopup").hidden;

    const modal = rewardOpen
        ? $("#rewardPopup")
        : currentPanel;

    if (event.key === "Escape") {

        if (rewardOpen) closeRewardPopup();

        else if (!$("#tutorialOverlay").hidden) {
            closeTutorial();
        }

        else if (currentPanel) closePanel();
    }

    if (event.key === "Tab" && modal) {

        const focusable = [...modal.querySelectorAll(
            "button, input, select, textarea, a[href]"
        )].filter(el =>
            !el.disabled && el.getClientRects().length > 0
        );

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable.at(-1);

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        }

        if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

// =====================================================
// 04. წიგნების ყდები
// =====================================================

function bookIllustration(book) {

    return `
        <svg viewBox="0 0 400 230"
             xmlns="http://www.w3.org/2000/svg"
             aria-hidden="true">

            <rect width="400" height="230"
                  fill="${book.color}"/>

            <circle cx="320" cy="45" r="95"
                    fill="#fff0c9" opacity=".19"/>

            <circle cx="200" cy="110" r="81"
                    fill="#243047" opacity=".18"/>

            <circle cx="200" cy="110" r="68"
                    fill="#fff0c9" opacity=".15"/>

            <path d="M0 180Q90 120 180 190T400 170V230H0Z"
                  fill="#243047" opacity=".23"/>

            <path d="M0 205Q100 165 200 210T400 195V230H0Z"
                  fill="#243047" opacity=".22"/>

            <g fill="#ffe4ac">

                <path d="M73 50l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"/>

                <path d="M325 130l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>

                <circle cx="115" cy="155" r="4"/>

                <circle cx="274" cy="53" r="3"/>

            </g>

            <text x="200"
                  y="146"
                  text-anchor="middle"
                  font-size="95">

                ${book.icon}

            </text>

        </svg>
    `;
}

// =====================================================
// 05. ბიბლიოთეკის ფუნქციები
// =====================================================

function bookCard(book) {

    const favorite = state.favorites.includes(book.id);
    const read = state.read.includes(book.id);

    return `
        <article class="book-card">

            <div class="book-cover">

                ${bookIllustration(book)}

                <span class="book-genre">
                    ${book.genre}
                </span>

                <button class="favorite-button ${favorite ? "active" : ""}"
                        data-favorite="${book.id}"
                        aria-pressed="${favorite}"
                        aria-label="რჩეულებში დამატება ან ამოღება">

                    ${favorite ? "♥" : "♡"}

                </button>

            </div>

            <div class="book-info">

                <div class="book-meta">

                    <span class="level-badge level-${book.level}">
                        ${levelNames[book.level]}
                    </span>

                    <span>${ageNames[book.age]} წელი</span>

                </div>

                <h3>${book.title}</h3>

                <p>${book.description}</p>

                <div class="book-footer">

                    <span class="read-status">

                        ${read ? "✓ წაკითხულია" : "3 აღმოჩენა გელოდება"}

                    </span>

                </div>

                <button class="primary-button"
                        data-read="${book.id}">

                    📖 ${read ? "ხელახლა წაკითხვა" : "კითხვის დაწყება"}

                </button>

            </div>

        </article>
    `;
}

function renderBooks() {

    const search = $("#searchBooks")
        .value.trim().toLowerCase();

    const difficulty = $("#difficultyFilter").value;

    const filtered = books.filter(book => {

        const searchable = [
            book.title,
            book.description,
            book.genre,
            ...book.text
        ].join(" ").toLowerCase();

        return (
            (!search || searchable.includes(search)) &&

            (selectedAge === "all" ||
                book.age === Number(selectedAge)) &&

            (selectedGenre === "all" ||
                book.genre === selectedGenre) &&

            (difficulty === "all" ||
                book.level === Number(difficulty)) &&

            (!favoritesOnly ||
                state.favorites.includes(book.id))
        );
    });

    $("#bookResults").textContent =
        `ნაპოვნია ${filtered.length} საკითხავი ამბავი`;

    $("#booksGrid").innerHTML = filtered.length

        ? filtered.map(bookCard).join("")

        : `
            <div class="empty-state">

                <div class="empty-icon">📚</div>

                <h3>ამბავი ვერ მოიძებნა</h3>

                <p>სცადე სხვა ჟანრი ან საძიებო სიტყვა.</p>

            </div>
        `;
}

$("#searchBooks").oninput = renderBooks;
$("#difficultyFilter").onchange = renderBooks;

$("#favoriteFilter").onclick = function () {

    favoritesOnly = !favoritesOnly;

    this.setAttribute(
        "aria-pressed",
        String(favoritesOnly)
    );

    this.textContent = favoritesOnly
        ? "♥ ჩემი რჩეულები"
        : "♡ ჩემი რჩეულები";

    renderBooks();
};

$("#resetFilters").onclick = function () {

    selectedAge = "all";
    selectedGenre = "all";
    favoritesOnly = false;

    $("#searchBooks").value = "";
    $("#difficultyFilter").value = "all";

    $("#favoriteFilter").textContent =
        "♡ ჩემი რჩეულები";

    $("#favoriteFilter").setAttribute(
        "aria-pressed", "false"
    );

    $$("[data-age]").forEach(b => {
        b.classList.toggle(
            "active",
            b.dataset.age === "all"
        );
    });

    $$("[data-genre]").forEach(b => {
        b.classList.toggle(
            "active",
            b.dataset.genre === "all"
        );
    });

    renderBooks();
};

// =====================================================
// 06. უცნობი სიტყვების გამოყოფა
// =====================================================

function highlightWords(text, book) {

    const words = Object.keys(book.words)
        .sort((a, b) => b.length - a.length);

    if (!words.length) return escapeHTML(text);

    const pattern = new RegExp(

        words.map(word =>
            word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        ).join("|"),

        "g"
    );

    let result = "";
    let start = 0;

    for (const match of text.matchAll(pattern)) {

        result += escapeHTML(
            text.slice(start, match.index)
        );

        result += `
            <button class="word"
                    data-word="${escapeHTML(match[0])}">

                ${escapeHTML(match[0])}

            </button>
        `;

        start = match.index + match[0].length;
    }

    result += escapeHTML(text.slice(start));

    return result;
}

// =====================================================
// 07. კითხვის სივრცე
// =====================================================

function readBook(id) {

    const book = books.find(b => b.id === id);

    if (!book) return;

    currentBook = book;

    $("#readerTitle").textContent = book.title;

    $("#readerGenre").textContent =
        `${book.genre} · ${levelNames[book.level]} · ${ageNames[book.age]} წელი`;

    $("#readerIllustration").innerHTML =
        bookIllustration(book);

    $("#storyText").innerHTML = book.text.map(p =>

        `<p>${highlightWords(p, book)}</p>`

    ).join("");

    $("#dictionaryWords").innerHTML =
        Object.keys(book.words).map(word => `

            <button data-word="${escapeHTML(word)}">
                ${escapeHTML(word)}
            </button>

        `).join("");

    $("#wordDefinition").hidden = true;

    $("#readingProgressFill").style.width = "0%";

    applyReadingSettings();

    openPanel("readerPanel");
}

function applyReadingSettings() {

    const settings = state.reading;

    const paper = $("#readingPaper");

    $("#fontSize").value = settings.size;
    $("#lineHeight").value = settings.line;

    $("#fontSizeValue").textContent =
        settings.size + " px";

    $("#lineHeightValue").textContent =
        settings.line.toFixed(1);

    $("#fontFamily").value = settings.font;

    $("#letterSpacing").checked = settings.spacing;
    $("#boldReading").checked = settings.bold;

    paper.style.setProperty(
        "--reading-size",
        settings.size + "px"
    );

    paper.style.setProperty(
        "--reading-line",
        settings.line
    );

    paper.style.setProperty(
        "--reading-spacing",
        settings.spacing ? "1.2px" : "0px"
    );

    paper.style.fontWeight =
        settings.bold ? "700" : "400";

    paper.dataset.theme = settings.theme;

    const fonts = {

        regular:
            '"FiraGO", "Noto Sans Georgian", Sylfaen, sans-serif',

        classic:
            '"Noto Serif Georgian", Sylfaen, serif',

        simple:
            '"Noto Sans Georgian", Arial, sans-serif'
    };

    paper.style.fontFamily = fonts[settings.font];

    $$("[data-reading-theme]").forEach(button => {

        const active =
            button.dataset.readingTheme === settings.theme;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });
}

$("#fontSize").oninput = function () {

    state.reading.size = Number(this.value);

    applyReadingSettings();
    saveState();
};

$("#lineHeight").oninput = function () {

    state.reading.line = Number(this.value);

    applyReadingSettings();
    saveState();
};

$("#fontFamily").onchange = function () {

    state.reading.font = this.value;

    applyReadingSettings();
    saveState();
};

$("#letterSpacing").onchange = function () {

    state.reading.spacing = this.checked;

    applyReadingSettings();
    saveState();
};

$("#boldReading").onchange = function () {

    state.reading.bold = this.checked;

    applyReadingSettings();
    saveState();
};

$("#resetReading").onclick = () => {

    state.reading = freshReadingSettings();

    applyReadingSettings();
    saveState();
};

$("#closeDefinition").onclick = () => {
    $("#wordDefinition").hidden = true;
};

$("#readerPanel .panel-content").addEventListener(
    "scroll",
    function () {

        const max =
            this.scrollHeight - this.clientHeight;

        const progress = max > 0
            ? this.scrollTop / max * 100
            : 100;

        $("#readingProgressFill").style.width =
            progress + "%";
    }
);

$("#finishReading").onclick = () => {

    if (!currentBook) return;

    if (!state.read.includes(currentBook.id)) {

        state.read.push(currentBook.id);

        notify(
            "კიდევ ერთი ამბავი აღმოაჩინე!",
            "📖"
        );
    }

    activeTask = [0, 1, 2].find(
        task => !completedTasks(currentBook.id).includes(task)
    ) ?? 0;

    saveState();
    updateStats();

    openPanel("trainPanel");
};

// =====================================================
// 08. დავალებების მატარებელი
// =====================================================

function renderTrain() {

    if (
        !currentBook ||
        !state.read.includes(currentBook.id)
    ) {
        currentBook = books.find(
            b => b.id === state.read.at(-1)
        ) || null;
    }

    $("#trainEmpty").hidden = Boolean(currentBook);
    $("#trainContent").hidden = !currentBook;

    if (!currentBook) return;

    $("#trainBookTitle").textContent =
        currentBook.title;

    let chooser = $("#trainBookChooser");

    if (!chooser) {

        chooser = document.createElement("select");
        chooser.id = "trainBookChooser";

        chooser.setAttribute(
            "aria-label",
            "აირჩიე წაკითხული ამბავი"
        );

        $(".train-information").after(chooser);

        chooser.style.marginBottom = "18px";

        chooser.onchange = () => {

            currentBook = books.find(
                b => b.id === chooser.value
            );

            activeTask = 0;

            renderTrain();
        };
    }

    chooser.innerHTML = books.filter(
        b => state.read.includes(b.id)
    ).map(book => `
        <option value="${book.id}">
            ${book.title}
        </option>
    `).join("");

    chooser.value = currentBook.id;

    updateTrainStatus();

    if (activeTask === 0) renderQuiz();
    if (activeTask === 1) renderTaskDrawing();
    if (activeTask === 2) renderCrossword();

    $("#taskReward").hidden =
        !completedTasks(currentBook.id).includes(activeTask);

    if (!$("#taskReward").hidden) {

        $("#taskRewardIcon").textContent =
            rewards[activeTask].icon;

        $("#taskRewardTitle").textContent =
            rewards[activeTask].title;

        $("#taskRewardText").textContent =
            "ეს აღმოჩენა უკვე შენს კოლექციაშია!";
    }
}

function updateTrainStatus() {

    if (!currentBook) return;

    const completed = completedTasks(currentBook.id);

    $("#trainProgress").textContent =
        `${completed.length} / 3 დავალება`;

    $$(".train-wagon").forEach(wagon => {

        const task = Number(wagon.dataset.task);

        wagon.classList.toggle(
            "active", task === activeTask
        );

        wagon.classList.toggle(
            "done", completed.includes(task)
        );

        wagon.setAttribute(
            "aria-pressed",
            String(task === activeTask)
        );

        wagon.querySelector(".wagon-status").textContent =
            completed.includes(task) ? "✓" : "○";
    });

    $("#nextTask").textContent = activeTask < 2

        ? "შემდეგი ვაგონი →"

        : "აღმოჩენების მუზეუმი →";
}

$("#nextTask").onclick = () => {

    if (activeTask < 2) {

        activeTask++;
        renderTrain();

        $("#taskArea").scrollIntoView({
            block: "nearest"
        });

    } else {
        openPanel("museumPanel");
    }
};

$("#backToStory").onclick = () => {

    if (currentBook) readBook(currentBook.id);
};

// =====================================================
// 09. ჯილდოების სისტემა
// =====================================================

let rewardPreviousFocus = null;

function awardTask(task) {

    if (!currentBook) return;

    const id = currentBook.id;

    state.tasks[id] ??= [];

    const isNew =
        !state.tasks[id].includes(task);

    if (isNew) {
        state.tasks[id].push(task);
    }

    saveState();
    updateStats();
    updateTrainStatus();

    const reward = rewards[task];

    $("#taskReward").hidden = false;

    $("#taskRewardIcon").textContent = reward.icon;
    $("#taskRewardTitle").textContent = reward.title;

    $("#taskRewardText").textContent =
        completedTasks(id).length === 3

            ? "ამ ამბის სამივე ვაგონი დაასრულე!"

            : "შენი აღმოჩენა მუზეუმში დაემატა.";

    if (isNew) {

        $("#rewardPopupIcon").textContent =
            reward.icon;

        $("#rewardPopupTitle").textContent =
            reward.title;

        $("#rewardPopupText").textContent =
            "გილოცავ! შენ ახალი აღმოჩენა შეიძინე.";

        rewardPreviousFocus = document.activeElement;

        if (currentPanel) currentPanel.inert = true;

        $("#rewardPopup").hidden = false;

        $("#closeReward").focus();
    }
}

function closeRewardPopup() {

    $("#rewardPopup").hidden = true;

    if (currentPanel) currentPanel.inert = false;

    rewardPreviousFocus?.focus();
}

$("#closeReward").onclick = closeRewardPopup;

// =====================================================
// 10. ინტერაქტიური ქვიზი
// =====================================================

function renderQuiz() {

    const book = currentBook;

    const draft = quizDrafts[book.id] ??= {};

    $("#taskArea").innerHTML = `

        <span class="eyebrow">
            ვაგონი 01 · აზრების მკვლევარი
        </span>

        <h2>რას გვიყვება ამბავი?</h2>

        <p>
            აირჩიე პასუხი. თუ გაგიჭირდება,
            გამოიყენე მინიშნება და კიდევ სცადე.
        </p>

        <form id="quizForm">

            ${book.quiz.map((question, index) => `

                <fieldset class="quiz-question"
                          data-question="${index}">

                    <legend>
                        ${index + 1}. ${question[0]}
                    </legend>

                    ${question[1].map((option, i) => `

                        <label class="quiz-option option">

                            <input type="radio"
                                   name="q${index}"
                                   value="${i}"
                                   ${draft[index] === i ? "checked" : ""}>

                            ${option}

                        </label>

                    `).join("")}

                    <div class="feedback"
                         role="status"
                         hidden>
                    </div>

                </fieldset>

            `).join("")}

            <button class="primary-button"
                    type="submit">

                პასუხების შემოწმება ✓

            </button>

            <div id="quizFeedback"
                 class="feedback"
                 role="status"
                 hidden>
            </div>

        </form>
    `;

    $("#quizForm").onchange = event => {

        if (event.target.type === "radio") {

            draft[Number(event.target.name.slice(1))] =
                Number(event.target.value);
        }
    };

    $("#quizForm").onsubmit = event => {

        event.preventDefault();

        const data = new FormData(event.currentTarget);

        let correct = 0;

        book.quiz.forEach((question, i) => {

            const selected = data.get("q" + i);

            const box = $(`[data-question="${i}"]`);

            const success =
                selected !== null &&
                Number(selected) === question[2];

            if (success) correct++;

            box.classList.toggle("correct", success);
            box.classList.toggle("incorrect", !success);

            feedback(

                box.querySelector(".feedback"),

                success

                    ? "✓ შესანიშნავია! სწორად გაიაზრე."

                    : selected === null

                        ? "ჯერ აირჩიე პასუხი."

                        : `მინიშნება: ${question[3]}`,

                !success
            );
        });

        if (correct === book.quiz.length) {

            feedback(
                $("#quizFeedback"),
                "ყველა შეკითხვას სწორად უპასუხე!"
            );

            awardTask(0);

        } else {

            feedback(
                $("#quizFeedback"),
                "კარგი მცდელობაა! მინიშნებები დაგეხმარება.",
                true
            );
        }
    };
}

// =====================================================
// 11. სახატავი დაფის სისტემა
// =====================================================

const PAPER_COLOR = "#f2e5c9";

function setupDrawing(canvas, model, getPen) {

    const ctx = canvas.getContext("2d");

    let pointer = null;

    function repaint() {

        ctx.fillStyle = PAPER_COLOR;

        ctx.fillRect(
            0, 0, canvas.width, canvas.height
        );

        for (const stroke of model.strokes) {

            if (!stroke.points.length) continue;

            ctx.lineCap = "round";
            ctx.lineJoin = "round";

            ctx.strokeStyle = stroke.color;
            ctx.fillStyle = stroke.color;
            ctx.lineWidth = stroke.width;

            const first = stroke.points[0];

            ctx.beginPath();

            ctx.arc(
                first[0], first[1],
                stroke.width / 2,
                0, Math.PI * 2
            );

            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(...first);

            for (const point of stroke.points.slice(1)) {
                ctx.lineTo(...point);
            }

            ctx.stroke();
        }
    }

    function position(event) {

        const r = canvas.getBoundingClientRect();

        return [
            (event.clientX - r.left) * canvas.width / r.width,
            (event.clientY - r.top) * canvas.height / r.height
        ];
    }

    canvas.onpointerdown = event => {

        if (pointer !== null || event.button !== 0) return;

        pointer = event.pointerId;

        canvas.setPointerCapture(pointer);

        const pen = getPen();

        model.strokes.push({

            color: pen.erase
                ? PAPER_COLOR
                : pen.color,

            width: pen.erase
                ? 30
                : pen.width,

            points: [position(event)]
        });

        repaint();
    };

    canvas.onpointermove = event => {

        if (pointer !== event.pointerId) return;

        const stroke = model.strokes.at(-1);

        if (!stroke) return;

        stroke.points.push(position(event));

        repaint();
    };

    canvas.onpointerup =
    canvas.onpointercancel =
    canvas.onlostpointercapture = event => {

        if (event.pointerId === pointer) {
            pointer = null;
        }
    };

    repaint();

    return {

        undo() {
            model.strokes.pop();
            pointer = null;
            repaint();
        },

        clear() {
            model.strokes.length = 0;
            pointer = null;
            repaint();
        },

        hasDrawing() {

            const pixels = ctx.getImageData(
                0, 0, canvas.width, canvas.height
            ).data;

            for (let i = 0; i < pixels.length; i += 4) {

                if (
                    pixels[i] !== 242 ||
                    pixels[i + 1] !== 229 ||
                    pixels[i + 2] !== 201
                ) return true;
            }

            return false;
        },

        image() {
            return canvas.toDataURL("image/png");
        }
    };
}

function downloadCanvas(canvas, name) {

    const link = document.createElement("a");

    link.href = canvas.toDataURL("image/png");
    link.download = name + ".png";

    link.click();
}

function saveGalleryItem(id, title, image, description) {

    const item = {
        id,
        title,
        image,
        description
    };

    const index = artworks.findIndex(
        art => art.id === id
    );

    if (index >= 0) artworks[index] = item;

    else artworks.push(item);
}

// =====================================================
// 12. მატარებლის სახატავი დავალება
// =====================================================

function renderTaskDrawing() {

    const book = currentBook;

    const model = drawingDrafts[book.id] ??= {
        strokes: [],
        description: ""
    };

    let erasing = false;

    $("#taskArea").innerHTML = `

        <span class="eyebrow">
            ვაგონი 02 · პატარა შემოქმედი
        </span>

        <h2>ამბავი ფერებში</h2>

        <p>${book.drawing}</p>

        <div class="draw-tools">

            <label>
                ფერი
                <input type="color"
                       id="taskColor"
                       value="#7961b9">
            </label>

            <label>
                ფუნჯის ზომა
                <input type="range"
                       id="taskBrush"
                       min="2"
                       max="30"
                       value="6">
            </label>

            <button id="taskEraser"
                    class="tool-button"
                    aria-pressed="false">

                საშლელი

            </button>

            <button id="taskUndo"
                    class="tool-button">

                ↶ უკან

            </button>

            <button id="taskClear"
                    class="tool-button">

                გასუფთავება

            </button>

        </div>

        <div class="drawing-canvas-wrap">

            <canvas id="taskCanvas"
                    width="800"
                    height="450"
                    aria-label="ამბის სახატავი დაფა">
            </canvas>

        </div>

        <label class="art-description">

            შეგიძლია შენი წარმოდგენა სიტყვებითაც აღწერო.

            <textarea id="taskDescription"
                      rows="3"
                      maxlength="700"
                      placeholder="ჩემს ნახატზე იქნებოდა..."></textarea>

        </label>

        <p class="privacy-note">
            არ ჩაწერო პირადი ინფორმაცია.
        </p>

        <div class="task-actions">

            <button class="primary-button"
                    id="finishTaskDrawing">

                ნამუშევარი დავასრულე ✦

            </button>

            <button class="secondary-button"
                    id="downloadTaskDrawing">

                ნახატის ჩამოტვირთვა ↓

            </button>

        </div>

        <div class="feedback"
             id="taskDrawingFeedback"
             role="status"
             hidden>
        </div>
    `;

    const canvas = $("#taskCanvas");

    $("#taskDescription").value = model.description;

    $("#taskDescription").oninput = function () {
        model.description = this.value;
    };

    const drawing = setupDrawing(

        canvas,

        model,

        () => ({
            color: $("#taskColor").value,
            width: Number($("#taskBrush").value),
            erase: erasing
        })
    );

    $("#taskEraser").onclick = function () {

        erasing = !erasing;

        this.setAttribute(
            "aria-pressed",
            String(erasing)
        );

        this.textContent =
            erasing ? "✓ საშლელი" : "საშლელი";
    };

    $("#taskUndo").onclick = () => drawing.undo();

    $("#taskClear").onclick = () => drawing.clear();

    $("#downloadTaskDrawing").onclick = () => {
        downloadCanvas(canvas, book.id + "-drawing");
    };

    $("#finishTaskDrawing").onclick = () => {

        if (
            !drawing.hasDrawing() &&
            !model.description.trim()
        ) {

            feedback(
                $("#taskDrawingFeedback"),
                "ჯერ დახატე ან აღწერე შენი წარმოდგენა.",
                true
            );

            return;
        }

        saveGalleryItem(
            book.id,
            book.title,
            drawing.image(),
            model.description
        );

        feedback(
            $("#taskDrawingFeedback"),
            "შენი წარმოდგენა უნიკალურია!"
        );

        awardTask(1);
    };
}

// =====================================================
// 13. დამოუკიდებელი შემოქმედების სახელოსნო
// =====================================================

const workshopModel = {
    strokes: [],
    description: ""
};

let workshopColor = "#25243c";
let workshopErase = false;

const workshop = setupDrawing(

    $("#artCanvas"),

    workshopModel,

    () => ({

        color: workshopColor,

        width: Number($("#brushSize").value),

        erase: workshopErase
    })
);

$$("[data-color]").forEach(button => {

    button.onclick = () => {

        workshopColor = button.dataset.color;

        workshopErase = false;

        $("#artEraser").setAttribute(
            "aria-pressed", "false"
        );

        $$(".paint-color").forEach(b => {
            b.classList.toggle("selected", b === button);
        });
    };
});

$("#customPaint").oninput = function () {

    workshopColor = this.value;
    workshopErase = false;

    $("#artEraser").setAttribute(
        "aria-pressed", "false"
    );

    $$(".paint-color").forEach(
        b => b.classList.remove("selected")
    );
};

$("#artEraser").onclick = function () {

    workshopErase = !workshopErase;

    this.setAttribute(
        "aria-pressed",
        String(workshopErase)
    );
};

$("#artUndo").onclick = () => workshop.undo();

$("#artClear").onclick = () => workshop.clear();

$("#artDescription").oninput = function () {
    workshopModel.description = this.value;
};

$("#downloadArtwork").onclick = () => {

    downloadCanvas(
        $("#artCanvas"),
        "my-artwork"
    );
};

$("#saveArtwork").onclick = () => {

    if (
        !workshop.hasDrawing() &&
        !workshopModel.description.trim()
    ) {

        feedback(
            $("#artFeedback"),
            "შექმენი ნახატი ან დაწერე შენი იდეა.",
            true
        );

        return;
    }

    saveGalleryItem(

        "art-" + Date.now(),

        "ჩემი შემოქმედებითი ნამუშევარი",

        workshop.image(),

        workshopModel.description
    );

    feedback(
        $("#artFeedback"),
        "შენი ნამუშევარი ამ სესიის გალერეაში დაემატა!"
    );
};

// =====================================================
// 14. კროსვორდის გენერატორი
// =====================================================

function createCrossword(entries) {

    const directions = [[0, 1], [1, 0]];

    function points(word) {

        const [dr, dc] =
            directions[word.direction];

        return [...word.word].map((letter, i) => ({

            row: word.row + dr * i,

            col: word.col + dc * i,

            letter
        }));
    }

    function boardFor(words) {

        const board = new Map();

        words.forEach(word => {

            points(word).forEach(p => {

                const key = `${p.row},${p.col}`;

                const cell = board.get(key) || {

                    letter: p.letter,
                    directions: []
                };

                cell.directions.push(word.direction);

                board.set(key, cell);
            });
        });

        return board;
    }

    function fits(word, board) {

        const cells = points(word);

        const [dr, dc] =
            directions[word.direction];

        const [sr, sc] =
            directions[1 - word.direction];

        const first = cells[0];
        const last = cells.at(-1);

        if (
            board.has(`${first.row - dr},${first.col - dc}`) ||
            board.has(`${last.row + dr},${last.col + dc}`)
        ) return false;

        let crossings = 0;

        for (const point of cells) {

            const key =
                `${point.row},${point.col}`;

            const cell = board.get(key);

            if (cell) {

                if (
                    cell.letter !== point.letter ||
                    cell.directions.includes(word.direction)
                ) return false;

                crossings++;

            } else {

                if (
                    board.has(`${point.row + sr},${point.col + sc}`) ||
                    board.has(`${point.row - sr},${point.col - sc}`)
                ) return false;
            }
        }

        return crossings > 0;
    }

    function search(placed, remaining) {

        if (!remaining.length) return placed;

        const board = boardFor(placed);

        for (let i = 0; i < remaining.length; i++) {

            const [word, clue] = remaining[i];

            for (const [key, cell] of board) {

                const [r, c] =
                    key.split(",").map(Number);

                for (let j = 0; j < word.length; j++) {

                    if (word[j] !== cell.letter) continue;

                    for (let d = 0; d < 2; d++) {

                        const [dr, dc] = directions[d];

                        const candidate = {

                            word,
                            clue,
                            row: r - dr * j,
                            col: c - dc * j,
                            direction: d
                        };

                        if (fits(candidate, board)) {

                            const result = search(

                                [...placed, candidate],

                                remaining.filter(
                                    (_, n) => n !== i
                                )
                            );

                            if (result) return result;
                        }
                    }
                }
            }
        }

        return null;
    }

    let placed = search(

        [{
            word: entries[0][0],
            clue: entries[0][1],
            row: 0,
            col: 0,
            direction: 0
        }],

        entries.slice(1)
    );

    // ალტერნატიული სიტყვების თავსატეხი

    if (!placed) {

        placed = entries.map(
            ([word, clue], i) => ({

                word,
                clue,
                row: i * 2,
                col: 0,
                direction: 0
            })
        );
    }

    const allPoints = placed.flatMap(points);

    const minRow = Math.min(
        ...allPoints.map(p => p.row)
    );

    const minCol = Math.min(
        ...allPoints.map(p => p.col)
    );

    placed = placed.map(word => ({

        ...word,

        row: word.row - minRow,

        col: word.col - minCol

    })).sort(
        (a, b) => a.row - b.row || a.col - b.col
    );

    let number = 0;
    let lastKey = "";

    placed.forEach(word => {

        const key = `${word.row},${word.col}`;

        if (key !== lastKey) number++;

        word.number = number;

        lastKey = key;
    });

    const all = placed.flatMap(points);

    return {

        words: placed,

        cells: boardFor(placed),

        rows: Math.max(...all.map(p => p.row)) + 1,

        cols: Math.max(...all.map(p => p.col)) + 1
    };
}

// =====================================================
// 15. კროსვორდის გამოსახვა
// =====================================================

function renderCrossword() {

    const book = currentBook;

    const cross = createCrossword(book.cross);

    const draft = crosswordDrafts[book.id] ??= {};

    let html = "";

    for (let row = 0; row < cross.rows; row++) {

        for (let col = 0; col < cross.cols; col++) {

            const key = `${row},${col}`;

            const cell = cross.cells.get(key);

            const start = cross.words.find(
                w => w.row === row && w.col === col
            );

            if (cell) {

                html += `

                    <div class="crossword-cell">

                        ${start ? `<small>${start.number}</small>` : ""}

                        <input type="text"
                               maxlength="1"
                               data-cell="${key}"
                               value="${escapeHTML(draft[key] || "")}"
                               autocomplete="off"
                               spellcheck="false"
                               aria-label="სტრიქონი ${row + 1}, სვეტი ${col + 1}">

                    </div>
                `;

            } else {

                html += `<div class="crossword-block"></div>`;
            }
        }
    }

    $("#taskArea").innerHTML = `

        <span class="eyebrow">
            ვაგონი 03 · სიტყვების მაძიებელი
        </span>

        <h2>სიტყვების კროსვორდი</h2>

        <p>
            წაიკითხე მინიშნებები და თითოეულ
            უჯრაში ერთი ქართული ასო ჩაწერე.
        </p>

        <div class="crossword-layout">

            <div class="crossword-scroll">

                <div class="crossword-grid"
                     style="--cols:${cross.cols}">

                    ${html}

                </div>

            </div>

            <div class="crossword-clues">

                ${[0, 1].map(direction => {

                    const words = cross.words.filter(
                        w => w.direction === direction
                    );

                    if (!words.length) return "";

                    return `

                        <h3>

                            ${direction === 0
                                ? "ჰორიზონტალურად →"
                                : "ვერტიკალურად ↓"}

                        </h3>

                        ${words.map(word => `

                            <p>

                                <b>${word.number}.</b>

                                ${word.clue}

                                (${word.word.length} ასო)

                            </p>

                        `).join("")}
                    `;

                }).join("")}

            </div>

        </div>

        <div class="task-actions">

            <button class="primary-button"
                    id="checkCrossword">

                შემოწმება ✓

            </button>

            <button class="secondary-button"
                    id="crosswordHint">

                💡 ერთი ასოს მინიშნება

            </button>

            <button class="text-button"
                    id="clearCrossword">

                გასუფთავება

            </button>

        </div>

        <div class="feedback"
             id="crosswordFeedback"
             role="status"
             hidden>
        </div>
    `;

    const inputs = $$("#taskArea [data-cell]");

    let direction = 0;

    function findCell(r, c) {
        return $(`[data-cell="${r},${c}"]`);
    }

    inputs.forEach(input => {

        input.onfocus = () => input.select();

        input.oninput = function () {

            this.value = this.value
                .toLowerCase()
                .replace(/[^ა-ჰ]/g, "")
                .slice(-1);

            draft[this.dataset.cell] = this.value;

            this.parentElement.classList.remove(
                "correct", "incorrect"
            );

            if (!this.value) return;

            const [r, c] =
                this.dataset.cell.split(",").map(Number);

            const next = direction === 0

                ? findCell(r, c + 1)

                : findCell(r + 1, c);

            next?.focus();
        };

        input.onkeydown = function (event) {

            const [r, c] =
                this.dataset.cell.split(",").map(Number);

            const moves = {

                ArrowRight: [r, c + 1, 0],
                ArrowLeft: [r, c - 1, 0],
                ArrowDown: [r + 1, c, 1],
                ArrowUp: [r - 1, c, 1]
            };

            if (moves[event.key]) {

                event.preventDefault();

                const [nr, nc, d] =
                    moves[event.key];

                direction = d;

                findCell(nr, nc)?.focus();
            }

            if (event.key === "Enter") {
                direction = 1 - direction;
            }
        };

        input.onclick = function () {

            const cell = cross.cells.get(
                this.dataset.cell
            );

            if (cell.directions.length === 1) {

                direction = cell.directions[0];
            }
        };
    });

    function check() {

        let correct = 0;

        inputs.forEach(input => {

            const answer = cross.cells.get(
                input.dataset.cell
            ).letter;

            const valid = input.value === answer;

            if (valid) correct++;

            input.parentElement.classList.toggle(
                "correct", valid
            );

            input.parentElement.classList.toggle(
                "incorrect",
                !valid && Boolean(input.value)
            );
        });

        if (correct === inputs.length) {

            feedback(
                $("#crosswordFeedback"),
                "შესანიშნავია! ყველა სიტყვა აღმოაჩინე!"
            );

            awardTask(2);

        } else {

            feedback(
                $("#crosswordFeedback"),
                `სწორია ${correct} უჯრა ${inputs.length}-დან. კიდევ სცადე!`,
                true
            );
        }
    }

    $("#checkCrossword").onclick = check;

    $("#crosswordHint").onclick = () => {

        const input = inputs.find(input =>

            input.value !== cross.cells.get(
                input.dataset.cell
            ).letter
        );

        if (!input) {

            check();
            return;
        }

        input.value = cross.cells.get(
            input.dataset.cell
        ).letter;

        draft[input.dataset.cell] = input.value;

        input.parentElement.classList.remove(
            "incorrect"
        );

        input.parentElement.classList.add(
            "correct"
        );

        input.focus();

        feedback(
            $("#crosswordFeedback"),
            "ერთი ასო აღმოაჩინე! ახლა დანარჩენებიც სცადე."
        );
    };

    $("#clearCrossword").onclick = () => {

        crosswordDrafts[book.id] = {};

        renderCrossword();
    };
}

// =====================================================
// 16. პროგრესი და მიღწევები
// =====================================================

function getBadges() {

    const journeys = books.filter(
        b => completedTasks(b.id).length === 3
    ).length;

    const genres = new Set(

        books.filter(
            b => state.read.includes(b.id)
        ).map(b => b.genre)

    ).size;

    return [

        {
            icon: "📖",
            title: "პირველი აღმოჩენა",
            description: "პირველი ამბის წაკითხვა",
            earned: state.read.length >= 1
        },

        {
            icon: "🔎",
            title: "აზრების მკვლევარი",
            description: "პირველი ქვიზის დასრულება",
            earned: books.some(
                b => completedTasks(b.id).includes(0)
            )
        },

        {
            icon: "🎨",
            title: "პატარა შემოქმედი",
            description: "პირველი სახატავი დავალება",
            earned: books.some(
                b => completedTasks(b.id).includes(1)
            )
        },

        {
            icon: "📘",
            title: "სიტყვების მაძიებელი",
            description: "პირველი კროსვორდი",
            earned: books.some(
                b => completedTasks(b.id).includes(2)
            )
        },

        {
            icon: "🚂",
            title: "მატარებლის მოგზაური",
            description: "სამივე ვაგონის დასრულება",
            earned: journeys >= 1
        },

        {
            icon: "🧭",
            title: "ჟანრების აღმომჩენი",
            description: "სამი განსხვავებული ჟანრი",
            earned: genres >= 3
        },

        {
            icon: "📚",
            title: "წიგნების მეგობარი",
            description: "ხუთი ამბის წაკითხვა",
            earned: state.read.length >= 5
        },

        {
            icon: "🌟",
            title: "ცნობისმოყვარე მკვლევარი",
            description: "ცხრა დავალების შესრულება",
            earned: totalTasks() >= 9
        }
    ];
}

function updateStats() {

    $("#booksRead").textContent = state.read.length;

    $("#starsCount").textContent = totalTasks();

    $("#badgesCount").textContent =
        getBadges().filter(b => b.earned).length;

    const progress = Math.round(
        state.read.length / books.length * 100
    );

    $("#progressPercent").textContent =
        progress + "%";

    $("#progressFill").style.width =
        progress + "%";

    $("#progressMessage").textContent =

        state.read.length

            ? `${state.read.length} აღმოჩენილი ამბავი. ასე გააგრძელე!`

            : "პირველი ამბავი გელოდება!";
}

// =====================================================
// 17. აღმოჩენების მუზეუმი
// =====================================================

function renderMuseum() {

    $("#museumRead").textContent =
        state.read.length;

    $("#museumTasks").textContent =
        totalTasks();

    $("#museumJourneys").textContent =

        books.filter(
            b => completedTasks(b.id).length === 3
        ).length;

    $("#museumGenres").textContent = new Set(

        books.filter(
            b => state.read.includes(b.id)
        ).map(b => b.genre)

    ).size;

    $("#badgesGrid").innerHTML =

        getBadges().map(badge => `

            <article class="badge-card ${badge.earned ? "earned" : ""}">

                <div class="badge-icon">
                    ${badge.icon}
                </div>

                <h3>${badge.title}</h3>

                <p>${badge.description}</p>

                <span class="badge-status">

                    ${badge.earned
                        ? "✓ აღმოჩენილია"
                        : "ჯერ აღმოსაჩენია"}

                </span>

            </article>

        `).join("");

    $("#readingHistory").innerHTML =

        state.read.length

            ? books.filter(
                b => state.read.includes(b.id)
            ).map(book => `

                <article class="history-item">

                    <span class="history-icon">
                        ${book.icon}
                    </span>

                    <div class="history-info">

                        <h4>${book.title}</h4>

                        <p>
                            ${completedTasks(book.id).length}
                            / 3 შესრულებული დავალება
                        </p>

                    </div>

                    <button class="secondary-button"
                            data-continue="${book.id}">

                        გაგრძელება →

                    </button>

                </article>

            `).join("")

            : `
                <div class="empty-state">
                    <p>შენი პირველი ამბავი გელოდება!</p>
                </div>
            `;

    const gallery = $("#artGallery");

    gallery.replaceChildren();

    if (!artworks.length) {

        gallery.innerHTML = `

            <div class="empty-state">

                <p>
                    აქ გამოჩნდება ამ სესიაში შექმნილი
                    შენი ნამუშევრები.
                </p>

            </div>
        `;

    } else {

        artworks.forEach(art => {

            const card = document.createElement("article");

            card.className = "artwork-card";

            const img = document.createElement("img");

            img.src = art.image;
            img.alt = "ჩემი შემოქმედებითი ნამუშევარი";

            const title = document.createElement("h4");

            title.textContent = art.title;

            const description = document.createElement("p");

            description.textContent = art.description;

            card.append(img, title, description);

            gallery.append(card);
        });
    }
}

// =====================================================
// 18. პერსონაჟები
// =====================================================

function updateAvatarPreview() {

    const character = characters[selectedCharacter];

    $("#avatarPreviewEmoji").textContent =
        character.icon + accessoryIcons[selectedAccessory];

    $("#avatarCharacterName").textContent =
        character.name;

    $$("[data-character]").forEach(button => {

        button.classList.toggle(

            "active",

            button.dataset.character === selectedCharacter
        );
    });

    $$("[data-accessory]").forEach(button => {

        button.classList.toggle(

            "active",

            button.dataset.accessory === selectedAccessory
        );
    });

    refresh3DAvatarPreview();
}

$("#saveAvatar").onclick = () => {

    state.character = selectedCharacter;

    state.accessory = selectedAccessory;

    $("#profileAvatar").textContent =
        characters[state.character].icon;

    saveState();

    updateWorldCharacter();

    notify("შენი ახალი პერსონაჟი მზადაა!", "🌟");

    closePanel();
};

// =====================================================
// 19. დემო რეგისტრაცია
// =====================================================

$("#registrationForm").onsubmit = function (event) {

    event.preventDefault();

    const data = new FormData(this);

    const email = String(data.get("parentEmail"));

    const nickname = String(data.get("childNickname"));

    if (!/^[^@\s]+@example\.com$/i.test(email)) {

        feedback(
            $("#registrationFeedback"),
            "გამოიყენეთ მხოლოდ სატესტო example.com მისამართი.",
            true
        );

        return;
    }

    if (!data.get("demoConsent")) return;

    $("#profileName").textContent = nickname;

    feedback(
        $("#registrationFeedback"),
        "დემო პროფილი შეიქმნა. რეალური ანგარიში არ გახსნილა და ინფორმაცია სერვერზე არ გაგზავნილა."
    );

    $("#closeDemoProfile").hidden = false;

    this.reset();

    notify("დემო პროფილი მზადაა!", "✓");
};

function resetDemoProfile() {

    $("#profileName").textContent = "მკითხველი";

    $("#registrationForm").reset();

    $("#registrationFeedback").hidden = true;

    $("#registrationFeedback").textContent = "";

    $("#closeDemoProfile").hidden = true;
}

$("#closeDemoProfile").onclick = resetDemoProfile;

$("#saveProgressLocally").onchange = function () {

    state.persist = this.checked;

    saveState();

    notify(

        state.persist

            ? "პროგრესი ამ ბრაუზერში შეინახება."

            : "პროგრესის მუდმივი შენახვა გამორთულია."
    );
};

$("#deleteProgress").onclick = () => {

    if (!confirm(
        "გსურს პროგრესისა და ნამუშევრების წაშლა?"
    )) return;

    state = freshState();

    artworks = [];

    drawingDrafts = {};
    quizDrafts = {};
    crosswordDrafts = {};

    currentBook = null;
    activeTask = 0;

    workshop.clear();

    workshopModel.description = "";

    $("#artDescription").value = "";

    $("#artFeedback").hidden = true;

    $("#saveProgressLocally").checked = false;

    $("#profileAvatar").textContent = "🦊";

    resetDemoProfile();

    saveState();
    updateStats();
    syncSettings();
    applyEnvironment();
    updateWorldCharacter();

    notify("ადგილობრივი პროგრესი წაიშალა.");
};

// =====================================================
// 20. მეგზური პერსონაჟი
// =====================================================

const guideMessages = [

    "აირჩიე ამბავი, რომელიც ყველაზე მეტად გაინტერესებს!",

    "თუ სიტყვა არ გესმის, დააჭირე მას და განმარტებას ნახავ.",

    "კითხვისას შეგიძლია შრიფტის ზომა და ფონი შეცვალო.",

    "ყველა აღმოჩენა მნიშვნელოვანია, თუნდაც პატარა იყოს.",

    "თუ პასუხი არასწორია, კიდევ სცადე. შეცდომაც სწავლის ნაწილია!",

    "წაკითხვის შემდეგ კითხვის მატარებელი გელოდება!",

    "შეგიძლია შენი საყვარელი პერსონაჟიც შექმნა."
];

let guideIndex = 0;

$("#guideButton").onclick = () => {

    $("#guideSpeech").hidden = false;

    $("#guideSpeech").textContent =
        guideMessages[guideIndex];

    guideIndex =
        (guideIndex + 1) % guideMessages.length;
};

// =====================================================
// 21. საერთო ინტერაქტიული ღილაკები
// =====================================================

document.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.hasAttribute("data-close")) {
        closePanel();
    }

    if (button.dataset.open) {
        openPanel(button.dataset.open);
    }

    if (button.dataset.read) {
        readBook(button.dataset.read);
    }

    if (button.dataset.age) {

        selectedAge = button.dataset.age;

        $$("[data-age]").forEach(b => {
            b.classList.toggle("active", b === button);
        });

        renderBooks();
    }

    if (button.dataset.genre) {

        selectedGenre = button.dataset.genre;

        $$("[data-genre]").forEach(b => {
            b.classList.toggle("active", b === button);
        });

        renderBooks();
    }

    if (button.dataset.favorite) {

        const id = button.dataset.favorite;

        if (state.favorites.includes(id)) {

            state.favorites = state.favorites.filter(
                item => item !== id
            );

        } else {

            state.favorites.push(id);

            notify("წიგნი რჩეულებში დაემატა!", "♡");
        }

        saveState();
        renderBooks();
    }

    if (button.dataset.readingTheme) {

        state.reading.theme =
            button.dataset.readingTheme;

        applyReadingSettings();
        saveState();
    }

    if (button.dataset.word && currentBook) {

        const word = button.dataset.word;

        $("#definitionWord").textContent = word;

        $("#definitionText").textContent =
            currentBook.words[word] || "";

        $("#wordDefinition").hidden = false;

        $("#wordDefinition").scrollIntoView({
            block: "nearest"
        });
    }

    if (
        button.dataset.task !== undefined &&
        currentBook
    ) {

        activeTask = Number(button.dataset.task);

        renderTrain();
    }

    if (button.dataset.continue) {

        currentBook = books.find(
            b => b.id === button.dataset.continue
        );

        activeTask = [0, 1, 2].find(
            t => !completedTasks(currentBook.id).includes(t)
        ) ?? 0;

        openPanel("trainPanel");
    }

    if (button.dataset.character) {

        selectedCharacter =
            button.dataset.character;

        updateAvatarPreview();
    }

    if (button.dataset.accessory) {

        selectedAccessory =
            button.dataset.accessory;

        updateAvatarPreview();
    }

    if (button.dataset.environment) {

        state.environment =
            button.dataset.environment;

        applyEnvironment();
        syncSettings();
        saveState();
    }
});

// =====================================================
// 22. პირველი ვიზიტის ინსტრუქცია
// =====================================================

const tutorial = [

    [
        "კეთილი იყოს შენი მობრძანება!",
        "ქალაქის დასათვალიერებლად გადაადგილე მაუსი დაჭერილი ღილაკით. ტელეფონზე გამოიყენე თითი."
    ],

    [
        "აღმოაჩინე ბიბლიოთეკა",
        "დააჭირე ბიბლიოთეკის შენობას ან ქვედა მენიუს და აირჩიე სასურველი ამბავი."
    ],

    [
        "შენი კითხვის მატარებელი",
        "წაკითხვის შემდეგ შეასრულე საინტერესო დავალებები და შეაგროვე აღმოჩენები."
    ]
];

let tutorialIndex = 0;

function showTutorial() {

    $("#tutorialOverlay").hidden = false;

    $("#worldApp").inert = true;

    $("#settingsButton").inert = true;

    $("#tutorialStep").textContent =
        `${tutorialIndex + 1} / ${tutorial.length}`;

    $("#tutorialTitle").textContent =
        tutorial[tutorialIndex][0];

    $("#tutorialText").textContent =
        tutorial[tutorialIndex][1];

    $("#nextTutorial").textContent =

        tutorialIndex === tutorial.length - 1

            ? "დავიწყოთ!"

            : "შემდეგი →";
}

function closeTutorial() {

    $("#tutorialOverlay").hidden = true;

    $("#worldApp").inert = Boolean(currentPanel);

    $("#settingsButton").inert = Boolean(currentPanel);
}

$("#skipTutorial").onclick = closeTutorial;

$("#nextTutorial").onclick = () => {

    tutorialIndex++;

    if (tutorialIndex >= tutorial.length) {

        closeTutorial();

    } else {

        showTutorial();
    }
};

// =====================================================
// 23. THREE.JS — 3D სამყაროს ძირითადი ცვლადები
// =====================================================

let THREE = null;
let scene = null;
let camera = null;
let renderer = null;
let controls = null;

let sun = null;
let ambient = null;
let waterMaterial = null;
let starGroup = null;

let worldCharacter = null;

let previewScene = null;
let previewCamera = null;
let previewRenderer = null;
let previewCharacter = null;

const clickableBuildings = [];

const locationAnchors = [];

const clouds = [];

const waterLines = [];

const trainCars = [];

const windowMaterials = [];

let cityTime = 0;

let lastFrameTime = 0;

let worldReady = false;

let skipped3D = false;

let previewUnavailable = false;

let randomSeed = 1729;

function random() {

    randomSeed = (randomSeed * 16807) % 2147483647;

    return randomSeed / 2147483647;
}

function reducedMotion() {

    return state.reduceMotion ||

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
}

// =====================================================
// 24. ჩატვირთვის ეკრანი
// =====================================================

function setLoading(percent, message) {

    $("#loadingBar").style.width = percent + "%";

    $("#loadingPercent").textContent = percent + "%";

    if (message) {

        $(".loading-message").textContent = message;
    }
}

function finishLoading() {

    setLoading(100, "ქალაქი მზადაა!");

    $("#loadingScreen").hidden = true;

    if (!skipped3D && !currentPanel) {

        showTutorial();
    }
}

$("#skipLoading").onclick = () => {

    skipped3D = true;

    $("#loadingScreen").hidden = true;

    openPanel("libraryPanel");
};

// =====================================================
// 25. 3D ობიექტების დამხმარე ფუნქციები
// =====================================================

function material(color, extra = {}) {

    return new THREE.MeshStandardMaterial({

        color,
        roughness: 0.8,

        ...extra
    });
}

function mesh(
    geometry,
    mat,
    x,
    y,
    z,
    parent = scene
) {

    const object = new THREE.Mesh(geometry, mat);

    object.position.set(x, y, z);

    object.castShadow = true;
    object.receiveShadow = true;

    parent.add(object);

    return object;
}

function box(w, h, d, color, x, y, z, parent = scene) {

    return mesh(

        new THREE.BoxGeometry(w, h, d),

        material(color),

        x, y, z, parent
    );
}

function sphere(
    radius,
    color,
    x,
    y,
    z,
    parent = scene,
    scale = [1, 1, 1]
) {

    const object = mesh(

        new THREE.SphereGeometry(radius, 16, 12),

        material(color),

        x, y, z, parent
    );

    object.scale.set(...scale);

    return object;
}

function cylinder(
    top,
    bottom,
    height,
    color,
    x,
    y,
    z,
    parent = scene,
    segments = 32
) {

    return mesh(

        new THREE.CylinderGeometry(
            top, bottom, height, segments
        ),

        material(color),

        x, y, z, parent
    );
}

// =====================================================
// 26. კუნძული და წყალი
// =====================================================

function createIsland() {

    // წყლის ზედაპირი

    waterMaterial = material(0x65bed4, {

        roughness: 0.38,

        metalness: 0.08
    });

    const water = mesh(

        new THREE.PlaneGeometry(240, 240),

        waterMaterial,

        0, -1.3, 0
    );

    water.rotation.x = -Math.PI / 2;

    water.castShadow = false;

    // კუნძულის მიწის ფენა

    const earth = cylinder(

        1, 0.91, 2.1,

        0xb88e60,

        0, -0.3, 0
    );

    earth.scale.set(20, 1, 14.5);

    // ქვიშის კიდეები

    const sand = cylinder(

        1, 1.01, 0.38,

        0xe4cb91,

        0, 0.86, 0
    );

    sand.scale.set(20.2, 1, 14.6);

    // მწვანე ზედაპირი

    const grass = cylinder(

        1, 1, 0.22,

        0x8bc47c,

        0, 1.08, 0
    );

    grass.scale.set(19.3, 1, 13.7);

    // წყლის პატარა ტალღები

    const waveMat = material(0xc2e9e9, {

        transparent: true,

        opacity: 0.38
    });

    for (let i = 0; i < 65; i++) {

        const angle = random() * Math.PI * 2;

        const radius = 1.1 + random() * 1.35;

        const x = Math.cos(angle) * 20 * radius;

        const z = Math.sin(angle) * 15 * radius;

        const wave = mesh(

            new THREE.BoxGeometry(
                0.5 + random() * 1.5,
                0.025,
                0.1
            ),

            waveMat,

            x, -1.25, z
        );

        wave.rotation.y = random() * Math.PI;

        wave.castShadow = false;

        waterLines.push({

            mesh: wave,

            x,
            z,

            phase: random() * 6
        });
    }
}

// =====================================================
// 27. ქალაქის ბილიკები
// =====================================================

function createPath(points, width = 1.5) {

    const curve = new THREE.CatmullRomCurve3(

        points.map(([x, z]) =>

            new THREE.Vector3(x, 1.19, z)
        )
    );

    const path = mesh(

        new THREE.TubeGeometry(
            curve, 40, width / 2, 8, false
        ),

        material(0xe7d1a6),

        0, 0, 0
    );

    path.scale.y = 0.06;

    path.position.y = 1.13;

    path.castShadow = false;
}

function createPaths() {

    createPath([[-10, -5], [-4, -1], [0, 0], [7, -5]]);

    createPath([[-8, 6], [-4, 3], [0, 0], [9, 5]]);

    createPath([[0, -8], [0, -4], [0, 0], [0, 8]]);

    createPath([[-12, 0], [-6, 1], [0, 0], [12, 0]]);

    // ცენტრალური მოედანი

    cylinder(
        3.1, 3.1, 0.09,

        0xdcc8a8,

        0, 1.23, 0
    );
}

// =====================================================
// 28. 3D სახლების შექმნა
// =====================================================

function createBuilding(config) {

    const group = new THREE.Group();

    group.position.set(
        config.x,
        1.21,
        config.z
    );

    group.rotation.y = config.rotation || 0;

    group.userData.panel = config.panel;

    scene.add(group);

    const w = config.width || 4.4;
    const h = config.height || 3.5;
    const d = config.depth || 3.8;

    // შენობის საძირკველი

    box(
        w + 0.5, 0.35, d + 0.5,

        0xd3bba0,

        0, 0.17, 0, group
    );

    // კედლები

    box(
        w, h, d,

        config.wall,

        0, h / 2 + 0.35, 0, group
    );

    // სახურავი

    const roof = mesh(

        new THREE.ConeGeometry(
            1, 1.8, 4
        ),

        material(config.roof),

        0, h + 1.12, 0,

        group
    );

    roof.rotation.y = Math.PI / 4;

    roof.scale.set(
        w * 0.83,
        1,
        d * 0.87
    );

    // კარის ჩარჩო

    box(
        1.35, 2.04, 0.17,

        0x916c56,

        0, 1.37, d / 2 + 0.06,

        group
    );

    // კარი

    box(
        1.03, 1.72, 0.19,

        config.door || 0x6f587f,

        0, 1.25, d / 2 + 0.16,

        group
    );

    // კარის სახელური

    sphere(
        0.08, 0xe9c96d,

        0.34, 1.2, d / 2 + 0.28,

        group
    );

    // ფანჯრები

    const glass = material(0x9ed8e5, {

        emissive: 0xffb85b,

        emissiveIntensity: 0
    });

    windowMaterials.push(glass);

    [-1, 1].forEach(side => {

        const x = side * w * 0.31;

        box(
            1.06, 1.2, 0.17,

            0x866d64,

            x, h * 0.67, d / 2 + 0.08,

            group
        );

        mesh(

            new THREE.BoxGeometry(0.86, 0.98, 0.19),

            glass,

            x, h * 0.67, d / 2 + 0.16,

            group
        );

        box(
            0.07, 0.98, 0.22,

            0xf1d8ae,

            x, h * 0.67, d / 2 + 0.22,

            group
        );

        box(
            0.86, 0.07, 0.22,

            0xf1d8ae,

            x, h * 0.67, d / 2 + 0.22,

            group
        );

        // გვერდითი ფანჯრები

        mesh(

            new THREE.BoxGeometry(0.15, 1, 1.1),

            glass,

            side * (w / 2 + 0.04),

            h * 0.65,

            0,

            group
        );

        // ყვავილის პატარა ქოთნები

        box(
            1.15, 0.28, 0.36,

            0xb57c57,

            x, h * 0.67 - 0.75,

            d / 2 + 0.35,

            group
        );

        for (let j = 0; j < 3; j++) {

            sphere(

                0.16,

                [0xe891a9, 0xe7c25d, 0xa68bda][j],

                x - 0.32 + j * 0.32,

                h * 0.67 - 0.48,

                d / 2 + 0.35,

                group
            );
        }
    });

    // საკვამური

    box(
        0.48, 1.25, 0.48,

        0xa96e58,

        w * 0.26, h + 1.35, -0.7,

        group
    );

    // კიბეები

    for (let i = 0; i < 3; i++) {

        box(
            1.7,

            0.12 + i * 0.1,

            0.52,

            0xc9b295,

            0,

            0.06 + i * 0.05,

            d / 2 + 1.0 - i * 0.35,

            group
        );
    }

    // შენობის ინდივიდუალური დეტალები

    if (config.panel === "libraryPanel") {

        // სახურავზე წიგნის სიმბოლო

        const book = new THREE.Group();

        book.position.set(
            0, h + 1.7, d * 0.22
        );

        book.rotation.x = -0.24;

        group.add(book);

        box(
            1.7, 1.2, 0.22,

            0xf0d28f,

            0, 0, 0, book
        );

        box(
            0.08, 1.12, 0.28,

            0x9c7751,

            0, 0, 0.04, book
        );

        for (let i = 0; i < 3; i++) {

            box(
                0.55, 0.055, 0.26,

                0xc4a373,

                -0.43, 0.32 - i * 0.23, 0.03,

                book
            );

            box(
                0.55, 0.055, 0.26,

                0xc4a373,

                0.43, 0.32 - i * 0.23, 0.03,

                book
            );
        }
    }

    if (config.panel === "museumPanel") {

        // მუზეუმის სვეტები

        [-1.7, 1.7].forEach(x => {

            cylinder(
                0.23, 0.29, h,

                0xe8d4ab,

                x, h / 2 + 0.4,

                d / 2 + 0.55,

                group
            );
        });

        cylinder(
            0.5, 0.6, 0.4,

            0xe2bc66,

            0, h + 2, 0,

            group
        );

        sphere(
            0.55, 0xf3cf79,

            0, h + 2.45, 0,

            group
        );
    }

    if (config.panel === "artPanel") {

        // სახურავთან ფერადი ფანქრები

        [0xe583a0, 0x7eacd8, 0xefc66b].forEach((c, i) => {

            const pencil = cylinder(

                0.12, 0.12, 1.4,

                c,

                -0.6 + i * 0.6,

                h + 1.55,

                d * 0.23,

                group,

                8
            );

            pencil.rotation.z =
                (i - 1) * 0.2;
        });
    }

    clickableBuildings.push(group);

    locationAnchors.push({

        group,

        label: document.getElementById(config.label),

        height: h + 2.6
    });

    return group;
}

// =====================================================
// 29. ქალაქის შენობები
// =====================================================

function createBuildings() {

    createBuilding({

        x: -9,
        z: -4.7,

        width: 5.3,
        height: 4.1,
        depth: 4.1,

        wall: 0xe8d0a7,
        roof: 0x9077c6,

        door: 0x6c598d,

        panel: "libraryPanel",
        label: "libraryLabel",

        rotation: 0.12
    });

    createBuilding({

        x: 8.1,
        z: -4.4,

        width: 4.6,
        height: 3.4,

        wall: 0xf0c1bc,
        roof: 0xcb789e,

        panel: "artPanel",
        label: "artLabel",

        rotation: -0.15
    });

    createBuilding({

        x: -8.4,
        z: 5.1,

        width: 4.6,
        height: 3.3,

        wall: 0xe8d9a8,
        roof: 0x66a899,

        panel: "museumPanel",
        label: "museumLabel"
    });

    createBuilding({

        x: 0,
        z: 8.3,

        width: 5.3,
        height: 2.8,
        depth: 3,

        wall: 0xefd1a0,
        roof: 0x6989b0,

        panel: "trainPanel",
        label: "trainLabel"
    });

    createBuilding({

        x: 0,
        z: -8.8,

        width: 3.6,
        height: 3,

        wall: 0xdac5e8,
        roof: 0x9975ad,

        panel: "avatarPanel",
        label: "avatarLabel"
    });

    createBuilding({

        x: 9.5,
        z: 5.1,

        width: 3.8,
        height: 3,

        wall: 0xd4e0c0,
        roof: 0x709d88,

        panel: "parentPanel",
        label: "parentLabel"
    });
}

// =====================================================
// 30. ხეები, ყვავილები და ბუნება
// =====================================================

function createTree(x, z, size = 1) {

    const group = new THREE.Group();

    group.position.set(x, 1.22, z);

    group.scale.setScalar(size);

    scene.add(group);

    cylinder(
        0.18, 0.25, 1.6,

        0x99704f,

        0, 0.8, 0, group
    );

    sphere(
        0.95, 0x65a76c,

        0, 2.15, 0, group,

        [1, 1.15, 1]
    );

    sphere(
        0.75, 0x82bd70,

        -0.45, 2.25, 0.18, group
    );

    sphere(
        0.63, 0x93c77b,

        0.46, 2.55, -0.1, group
    );

    sphere(
        0.52, 0x75b16a,

        0, 2.95, 0, group
    );
}

function createPine(x, z, size = 1) {

    const group = new THREE.Group();

    group.position.set(x, 1.22, z);

    group.scale.setScalar(size);

    scene.add(group);

    cylinder(
        0.15, 0.2, 1.1,

        0x906b4a,

        0, 0.55, 0, group
    );

    [0, 1, 2].forEach(i => {

        mesh(

            new THREE.ConeGeometry(
                1.12 - i * 0.2,
                1.55,
                10
            ),

            material(
                [0x477f63, 0x5a9a72, 0x83b882][i]
            ),

            0, 1.3 + i * 0.72, 0,

            group
        );
    });
}

function createNature() {

    const treePositions = [

        [-15, -4], [-13, -8],
        [-6, -10.5], [5, -10.5],
        [13, -7], [16, -2],
        [15, 6], [6, 10.5],
        [-6, 10.3], [-15, 5],
        [-12.8, 0.8], [12.8, 0.5],
        [-3.8, -5], [3.8, -5]
    ];

    treePositions.forEach(([x, z], i) => {

        const size = 0.75 + random() * 0.35;

        if (i % 3 === 0) {

            createPine(x, z, size);

        } else {

            createTree(x, z, size);
        }
    });

    const flowerColors = [
        0xeeb0ba,
        0xf2d477,
        0xa691ce
    ];

    // ყვავილები კუნძულის კიდეებზე

    for (let i = 0; i < 40; i++) {

        const a = random() * Math.PI * 2;

        const r = 0.72 + random() * 0.14;

        const x = Math.cos(a) * 18 * r;

        const z = Math.sin(a) * 12.5 * r;

        const nearBuilding = clickableBuildings.some(
            building => Math.hypot(
                building.position.x - x,
                building.position.z - z
            ) < 3.5
        );

        if (nearBuilding) continue;

        cylinder(
            0.035, 0.035, 0.27,

            0x529b65,

            x, 1.34, z,

            scene, 6
        );

        sphere(
            0.12,

            flowerColors[i % 3],

            x, 1.52, z
        );
    }
}

// =====================================================
// 31. ცენტრალური შადრევანი
// =====================================================

function createFountain() {

    const group = new THREE.Group();

    group.position.set(0, 1.24, 0);

    scene.add(group);

    cylinder(
        1.45, 1.6, 0.4,

        0xcfc3aa,

        0, 0.2, 0, group
    );

    cylinder(
        1.26, 1.26, 0.1,

        0x79c6d7,

        0, 0.44, 0, group
    );

    const rim = mesh(

        new THREE.TorusGeometry(
            1.35, 0.13, 8, 48
        ),

        material(0xe5d6ba),

        0, 0.48, 0, group
    );

    rim.rotation.x = Math.PI / 2;

    cylinder(
        0.25, 0.43, 1.05,

        0xc1b5a1,

        0, 0.95, 0, group
    );

    sphere(
        0.28, 0x98d8df,

        0, 1.58, 0, group
    );

    for (let i = 0; i < 8; i++) {

        const a = i / 8 * Math.PI * 2;

        const curve = new THREE.QuadraticBezierCurve3(

            new THREE.Vector3(0, 1.6, 0),

            new THREE.Vector3(
                Math.cos(a) * 0.9,
                1.95,
                Math.sin(a) * 0.9
            ),

            new THREE.Vector3(
                Math.cos(a) * 1.05,
                0.48,
                Math.sin(a) * 1.05
            )
        );

        mesh(

            new THREE.TubeGeometry(
                curve, 16, 0.045, 5, false
            ),

            material(0x9ee1e8, {

                transparent: true,

                opacity: 0.8
            }),

            0, 0, 0, group
        );
    }
}

// =====================================================
// 32. ქალაქის სკამები და ფარნები
// =====================================================

function createBench(x, z, rotation) {

    const group = new THREE.Group();

    group.position.set(x, 1.22, z);

    group.rotation.y = rotation;

    scene.add(group);

    box(
        1.65, 0.14, 0.58,

        0xc49462,

        0, 0.48, 0, group
    );

    box(
        1.65, 0.42, 0.13,

        0xc49462,

        0, 0.82, -0.28, group
    );

    [-0.6, 0.6].forEach(x => {

        box(
            0.15, 0.48, 0.42,

            0x6c7775,

            x, 0.24, 0, group
        );
    });
}

function createLamp(x, z) {

    const group = new THREE.Group();

    group.position.set(x, 1.22, z);

    scene.add(group);

    cylinder(
        0.075, 0.12, 2.25,

        0x566778,

        0, 1.12, 0, group, 10
    );

    const lampMaterial = material(
        0xffe1a0,
        {
            emissive: 0xffc86d,
            emissiveIntensity: 0.15
        }
    );

    windowMaterials.push(lampMaterial);

    mesh(

        new THREE.BoxGeometry(
            0.4, 0.48, 0.4
        ),

        lampMaterial,

        0, 2.35, 0, group
    );

    mesh(

        new THREE.ConeGeometry(
            0.36, 0.3, 4
        ),

        material(0x566778),

        0, 2.72, 0, group
    );
}

function createFurniture() {

    createBench(-3.5, 1.6, 0.7);
    createBench(3.5, -1.6, 3.8);

    createLamp(-3, -2);
    createLamp(3, 2);
    createLamp(-12, 3);
    createLamp(12, 3);
}

// =====================================================
// 33. 3D მატარებლის ლიანდაგი
// =====================================================

const RAIL_X = 17.7;
const RAIL_Z = 12.1;

function railPoint(angle, offset = 0) {

    return new THREE.Vector3(

        Math.cos(angle) * (RAIL_X + offset),

        1.35,

        Math.sin(angle) * (RAIL_Z + offset)
    );
}

function createRailway() {

    // ლიანდაგის განივი ნაწილები

    for (let i = 0; i < 105; i++) {

        const angle = i / 105 * Math.PI * 2;

        const p = railPoint(angle);

        const sleeper = box(

            0.92, 0.09, 0.2,

            0x9b7455,

            p.x, 1.24, p.z
        );

        sleeper.rotation.y = -angle;
    }

    // ორი მეტალის რელსი

    [-0.32, 0.32].forEach(offset => {

        const points = [];

        for (let i = 0; i < 120; i++) {

            points.push(

                railPoint(
                    i / 120 * Math.PI * 2,
                    offset
                )
            );
        }

        const curve = new THREE.CatmullRomCurve3(
            points, true
        );

        mesh(

            new THREE.TubeGeometry(
                curve, 160, 0.055, 6, true
            ),

            material(0x687986, {

                metalness: 0.45,

                roughness: 0.55
            }),

            0, 0, 0
        );
    });
}

// =====================================================
// 34. მოძრავი 3D მატარებელი
// =====================================================

function createTrainCar(color, locomotive = false) {

    const group = new THREE.Group();

    scene.add(group);

    // მატარებლის ქვედა ნაწილი

    box(
        2.0, 0.28, 0.95,

        0x566071,

        0, 0.46, 0, group
    );

    // მატარებლის კორპუსი

    box(
        1.85, 0.95, 0.9,

        color,

        0, 1.04, 0, group
    );

    // სახურავი

    box(
        2.02, 0.16, 1.05,

        locomotive ? 0x594d91 : color,

        0, 1.6, 0, group
    );

    // ფანჯრები

    [-0.47, 0.47].forEach(side => {

        [-0.5, 0.1, 0.6].forEach(x => {

            box(
                0.36, 0.38, 0.06,

                0xc6e3e7,

                x, 1.13, side,

                group
            );
        });
    });

    // ბორბლები

    [-0.63, 0.63].forEach(x => {

        [-0.5, 0.5].forEach(z => {

            const wheel = cylinder(

                0.28, 0.28, 0.13,

                0x3a4654,

                x, 0.31, z,

                group,

                16
            );

            wheel.rotation.x = Math.PI / 2;
        });
    });

    if (locomotive) {

        cylinder(
            0.17, 0.21, 0.62,

            0x4c486a,

            0.65, 1.8, 0, group
        );

        sphere(
            0.19, 0xffde87,

            1, 0.98, 0, group
        );

        box(
            0.23, 0.45, 1.15,

            0xbfa771,

            1.07, 0.48, 0, group
        );
    }

    return group;
}

function createTrain() {

    trainCars.push(
        createTrainCar(0x9279c9, true),
        createTrainCar(0xe8be70),
        createTrainCar(0xe19bb6),
        createTrainCar(0x80c7b1)
    );
}

function moveTrain() {

    trainCars.forEach((car, i) => {

        const angle = cityTime * 0.15 - i * 0.155;

        const p = railPoint(angle);

        car.position.set(p.x, 1.3, p.z);

        const tangent = new THREE.Vector3(

            -RAIL_X * Math.sin(angle),

            0,

            RAIL_Z * Math.cos(angle)
        );

        car.rotation.y = -Math.atan2(
            tangent.z, tangent.x
        );
    });
}

// =====================================================
// 35. 3D ცხოველი — პერსონაჟი
// =====================================================

function createCharacter(type, accessory) {

    const config = characters[type];

    const group = new THREE.Group();

    const color = config.color;

    const cream = type === "panda"
        ? 0xf3eee4
        : 0xf4dfbf;

    // ტანი

    sphere(
        0.75, color,

        0, 0.95, 0, group,

        [0.75, 1, 0.63]
    );

    // მუცელი

    sphere(
        0.42, cream,

        0, 0.92, 0.38, group,

        [0.9, 1.25, 0.32]
    );

    // თავი

    sphere(
        0.68, color,

        0, 2.0, 0, group,

        [1.04, 0.94, 0.86]
    );

    // ყურები

    [-1, 1].forEach(side => {

        if (["fox", "cat", "owl"].includes(type)) {

            const ear = mesh(

                new THREE.ConeGeometry(
                    0.31, 0.73, 4
                ),

                material(color),

                side * 0.47,

                2.58,

                0,

                group
            );

            ear.rotation.z = -side * 0.18;

        } else if (type === "rabbit") {

            const ear = sphere(

                0.26, color,

                side * 0.33, 2.93, 0,

                group,

                [0.8, 2.35, 0.63]
            );

            ear.rotation.z = -side * 0.12;

            sphere(
                0.15, 0xe4a4b8,

                side * 0.33,

                2.96, 0.13,

                group,

                [0.8, 2.6, 0.25]
            );

        } else {

            sphere(

                0.31,

                type === "panda"
                    ? 0x343b45
                    : color,

                side * 0.53,

                2.5, 0,

                group
            );
        }

        // ხელები

        const arm = sphere(

            0.28,

            type === "panda"
                ? 0x353b46
                : color,

            side * 0.59,

            1.03, 0,

            group,

            [0.75, 1.5, 0.8]
        );

        arm.rotation.z = side * 0.3;

        // ფეხები

        sphere(

            0.31,

            type === "panda"
                ? 0x353b46
                : color,

            side * 0.35,

            0.22, 0.12,

            group,

            [1, 0.65, 1.3]
        );

        // თვალების გარშემო დეტალი

        if (["panda", "owl"].includes(type)) {

            sphere(

                0.29,

                type === "panda"
                    ? 0x343b45
                    : cream,

                side * 0.29,

                2.07,

                0.47,

                group,

                [0.85, 1, 0.3]
            );
        }

        // თვალები

        sphere(
            0.095, 0x30343e,

            side * 0.27,

            2.12, 0.56,

            group
        );

        sphere(
            0.027, 0xf8e9d8,

            side * 0.27 + 0.02,

            2.15, 0.645,

            group
        );

        // ლოყები

        sphere(
            0.11, 0xe5a2a2,

            side * 0.42,

            1.88, 0.45,

            group,

            [1, 0.65, 0.3]
        );
    });

    // დრუნჩი

    sphere(
        0.29, cream,

        0, 1.81, 0.54,

        group,

        [1.25, 0.75, 0.57]
    );

    sphere(
        0.105,

        type === "owl"
            ? 0xe4b258
            : 0x483b3d,

        0, 1.88, 0.71, group
    );

    // კუდი

    if (["fox", "cat", "rabbit"].includes(type)) {

        const tail = sphere(

            0.4, color,

            0.54, 0.75, -0.58,

            group,

            type === "rabbit"

                ? [0.8, 0.8, 0.8]

                : [0.7, 1.75, 0.8]
        );

        tail.rotation.z = -0.65;
    }

    // აქსესუარები

    if (accessory === "hat") {

        cylinder(
            0.6, 0.6, 0.1,

            0x554573,

            0, 2.55, 0, group
        );

        cylinder(
            0.38, 0.43, 0.5,

            0x554573,

            0, 2.82, 0, group
        );
    }

    if (accessory === "glasses") {

        [-1, 1].forEach(side => {

            mesh(

                new THREE.TorusGeometry(
                    0.19, 0.035, 8, 24
                ),

                material(0x5c477e),

                side * 0.27,

                2.12, 0.67,

                group
            );
        });

        box(
            0.19, 0.05, 0.05,

            0x5c477e,

            0, 2.12, 0.67, group
        );
    }

    if (accessory === "scarf") {

        const scarf = mesh(

            new THREE.TorusGeometry(
                0.43, 0.13, 12, 32
            ),

            material(0xce6f91),

            0, 1.52, 0, group
        );

        scarf.rotation.x = Math.PI / 2;

        box(
            0.28, 0.65, 0.12,

            0xce6f91,

            0.29, 1.22, 0.44,

            group
        );
    }

    if (accessory === "bag") {

        box(
            0.78, 0.88, 0.35,

            0x7c9bbd,

            0, 1.05, -0.54,

            group
        );
    }

    return group;
}

function disposeGroup(group) {

    if (!group) return;

    group.traverse(object => {

        object.geometry?.dispose();

        if (object.material) {

            const materials = Array.isArray(object.material)

                ? object.material

                : [object.material];

            materials.forEach(mat => mat.dispose());
        }
    });
}

function updateWorldCharacter() {

    if (!scene || !THREE) return;

    if (worldCharacter) {

        scene.remove(worldCharacter);

        disposeGroup(worldCharacter);
    }

    worldCharacter = createCharacter(
        state.character,
        state.accessory
    );

    worldCharacter.scale.setScalar(0.73);

    worldCharacter.position.set(
        3.8, 1.22, 3.1
    );

    worldCharacter.rotation.y = 0.5;

    scene.add(worldCharacter);
}

// =====================================================
// 36. პერსონაჟის 3D წინასწარი ხედი
// =====================================================

function refresh3DAvatarPreview() {

    if (!THREE || !worldReady || previewUnavailable) return;

    try {

        const container = $("#avatarPreview3D");

        if (!previewRenderer) {

            previewScene = new THREE.Scene();

            previewCamera =
                new THREE.PerspectiveCamera(
                    36, 1, 0.1, 100
                );

            previewCamera.position.set(5, 3.3, 7);

            previewCamera.lookAt(0, 1.5, 0);

            previewRenderer =
                new THREE.WebGLRenderer({

                    antialias: true,

                    alpha: true
                });

            previewRenderer.setPixelRatio(
                Math.min(devicePixelRatio, 1.5)
            );

            container.appendChild(
                previewRenderer.domElement
            );

            previewScene.add(

                new THREE.HemisphereLight(
                    0xfff3dd,
                    0x8e87ae,
                    2.2
                )
            );

            const light =
                new THREE.DirectionalLight(
                    0xffe1bd, 2.3
                );

            light.position.set(5, 7, 5);

            previewScene.add(light);

            cylinder(
                1.35, 1.45, 0.2,

                0x8273b3,

                0, -0.1, 0,

                previewScene
            );
        }

        if (previewCharacter) {

            previewScene.remove(previewCharacter);

            disposeGroup(previewCharacter);
        }

        previewCharacter = createCharacter(

            selectedCharacter,

            selectedAccessory
        );

        previewScene.add(previewCharacter);

        $("#avatarPreviewEmoji").hidden = true;

        resizePreview();

        previewRenderer.render(
            previewScene, previewCamera
        );

    } catch (error) {

        previewUnavailable = true;

        $("#avatarPreviewEmoji").hidden = false;

        $("#avatarPreview3D").replaceChildren();

        previewRenderer?.dispose();

        previewRenderer = null;
    }
}

function resizePreview() {

    if (!previewRenderer) return;

    const container = $("#avatarPreview3D");

    const width = container.clientWidth || 240;

    const height = 260;

    previewRenderer.setSize(width, height);

    previewCamera.aspect = width / height;

    previewCamera.updateProjectionMatrix();
}

// =====================================================
// 37. მოძრავი ღრუბლები და ვარსკვლავები
// =====================================================

function createClouds() {

    for (let i = 0; i < 7; i++) {

        const cloud = new THREE.Group();

        const color = 0xeaf3e9;

        sphere(
            1.25, color,
            0, 0, 0, cloud,
            [1.2, 0.55, 0.7]
        );

        sphere(
            0.95, color,
            1.05, 0.1, 0, cloud
        );

        sphere(
            0.92, color,
            -1.05, 0, 0.1, cloud
        );

        sphere(
            0.91, color,
            0, 0.55, 0, cloud
        );

        cloud.position.set(

            -27 + random() * 54,

            8 + random() * 3,

            -23 + random() * 46
        );

        cloud.scale.setScalar(
            0.7 + random() * 0.8
        );

        cloud.traverse(object => {

            if (object.isMesh) {

                object.castShadow = false;
                object.receiveShadow = false;
            }
        });

        scene.add(cloud);

        clouds.push({

            mesh: cloud,

            x: cloud.position.x,

            phase: random() * 7
        });
    }
}

function createStars() {

    starGroup = new THREE.Group();

    const positions = [];

    for (let i = 0; i < 250; i++) {

        const angle = random() * Math.PI * 2;

        const y = 10 + random() * 30;

        const radius = 35 + random() * 30;

        positions.push(

            Math.cos(angle) * radius,

            y,

            Math.sin(angle) * radius
        );
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(
            positions, 3
        )
    );

    const stars = new THREE.Points(

        geometry,

        new THREE.PointsMaterial({

            color: 0xffedc7,

            size: 0.2,

            transparent: true,

            opacity: 0.8
        })
    );

    starGroup.add(stars);

    scene.add(starGroup);

    starGroup.visible = false;
}

// =====================================================
// 38. დღე, მზის ჩასვლა და ღამე
// =====================================================

const environments = {

    day: {

        sky: 0x9cd8e9,

        water: 0x65bed4,

        sun: 0xffebcc,

        intensity: 2.8,

        ambient: 1.8,

        icon: "☀️",

        title: "მზიანი დღე"
    },

    sunset: {

        sky: 0xd8a7bf,

        water: 0x9999c4,

        sun: 0xffb16f,

        intensity: 2.5,

        ambient: 1.3,

        icon: "🌅",

        title: "მზის ჩასვლა"
    },

    night: {

        sky: 0x172443,

        water: 0x294966,

        sun: 0xa6b6ff,

        intensity: 0.65,

        ambient: 0.85,

        icon: "🌙",

        title: "ვარსკვლავიანი ღამე"
    }
};

function applyEnvironment() {

    const env = environments[state.environment];

    $("#weatherIcon").textContent = env.icon;

    $("#weatherText").textContent = env.title;

    $("#worldApp").classList.toggle(
        "night",
        state.environment === "night"
    );

    $("#worldApp").classList.toggle(
        "sunset",
        state.environment === "sunset"
    );

    if (!scene) return;

    scene.background.set(env.sky);

    if (scene.fog) {
        scene.fog.color.set(env.sky);
    }

    sun.color.set(env.sun);

    sun.intensity = env.intensity;

    ambient.intensity = env.ambient;

    waterMaterial.color.set(env.water);

    if (starGroup) {

        starGroup.visible =
            state.environment === "night";
    }

    windowMaterials.forEach(mat => {

        mat.emissiveIntensity =

            state.environment === "night"

                ? 1.0

                : state.environment === "sunset"

                    ? 0.28

                    : 0.04;
    });

    clouds.forEach(cloud => {

        cloud.mesh.visible =
            state.environment !== "night";
    });
}

$("#weatherButton").onclick = () => {

    const options = [
        "day", "sunset", "night"
    ];

    const i = options.indexOf(state.environment);

    state.environment = options[
        (i + 1) % options.length
    ];

    applyEnvironment();

    syncSettings();

    saveState();
};

// =====================================================
// 39. გრაფიკის პარამეტრები
// =====================================================

function syncSettings() {

    $("#reduceAnimations").checked =
        state.reduceMotion;

    $("#showLocationNames").checked =
        state.showNames;

    $("#graphicsQuality").value =
        state.quality;

    document.body.classList.toggle(

        "reduce-motion",

        reducedMotion()
    );

    document.body.classList.toggle(

        "hide-location-names",

        !state.showNames
    );

    $$("[data-environment]").forEach(button => {

        button.classList.toggle(

            "active",

            button.dataset.environment === state.environment
        );
    });

    if (controls) {

        controls.enableDamping =
            !reducedMotion();
    }

    applyGraphicsQuality();
}

function applyGraphicsQuality() {

    if (!renderer) return;

    const ratios = {

        low: 1,

        medium: 1.5,

        high: 2
    };

    renderer.setPixelRatio(

        Math.min(

            window.devicePixelRatio || 1,

            ratios[state.quality]
        )
    );

    renderer.shadowMap.enabled =
        state.quality !== "low";

    resizeWorld();
}

$("#reduceAnimations").onchange = function () {

    state.reduceMotion = this.checked;

    syncSettings();
    saveState();
};

$("#showLocationNames").onchange = function () {

    state.showNames = this.checked;

    syncSettings();
    saveState();
};

$("#graphicsQuality").onchange = function () {

    state.quality = this.value;

    applyGraphicsQuality();
    saveState();
};

// =====================================================
// 40. კამერის მართვა
// =====================================================

function resetCameraView() {

    if (!camera || !controls) return;

    camera.position.set(30, 29, 34);

    camera.zoom = 1;

    camera.updateProjectionMatrix();

    controls.target.set(0, 1.7, 0);

    controls.update();
}

function zoomCamera(amount) {

    if (!camera || !controls) return;

    camera.zoom = Math.max(

        controls.minZoom,

        Math.min(

            controls.maxZoom,

            camera.zoom * amount
        )
    );

    camera.updateProjectionMatrix();
}

function rotateCamera(angle) {

    if (!camera || !controls) return;

    const offset = camera.position.clone()
        .sub(controls.target);

    offset.applyAxisAngle(

        new THREE.Vector3(0, 1, 0),

        angle
    );

    camera.position.copy(
        controls.target.clone().add(offset)
    );

    controls.update();
}

$("#zoomIn").onclick = () => zoomCamera(1.15);

$("#zoomOut").onclick = () => zoomCamera(0.87);

$("#rotateLeft").onclick = () => rotateCamera(0.3);

$("#rotateRight").onclick = () => rotateCamera(-0.3);

$("#resetCamera").onclick = resetCameraView;

$("#fullscreenButton").onclick = async () => {

    try {

        if (!document.fullscreenElement) {

            await document.documentElement.requestFullscreen();

        } else {

            await document.exitFullscreen();
        }

    } catch (error) {

        notify("სრული ეკრანი ამ ბრაუზერში მიუწვდომელია.");
    }
};

function resizeWorld() {

    if (!renderer || !camera) return;

    const container = $("#worldCanvas");

    const width = container.clientWidth || innerWidth;

    const height = container.clientHeight || innerHeight;

    const aspect = width / height;

    const size = Math.max(
        18.7,
        26 / aspect
    );

    camera.left = -size * aspect;
    camera.right = size * aspect;

    camera.top = size;
    camera.bottom = -size;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    resizePreview();
}

window.addEventListener("resize", resizeWorld);

// =====================================================
// 41. შენობებზე დაჭერის ფუნქცია
// =====================================================

function enableBuildingInteraction() {

    const raycaster = new THREE.Raycaster();

    const pointer = new THREE.Vector2();

    let start = null;

    function pick(event) {

        const rect =
            renderer.domElement.getBoundingClientRect();

        pointer.x =

            (event.clientX - rect.left)
            / rect.width * 2 - 1;

        pointer.y =

            -(event.clientY - rect.top)
            / rect.height * 2 + 1;

        raycaster.setFromCamera(
            pointer, camera
        );

        const hits = raycaster.intersectObjects(

            clickableBuildings,

            true
        );

        if (!hits.length) return null;

        let object = hits[0].object;

        while (object && !object.userData.panel) {

            object = object.parent;
        }

        return object;
    }

    renderer.domElement.addEventListener(

        "pointerdown",

        event => {

            start = [
                event.clientX,
                event.clientY
            ];
        }
    );

    renderer.domElement.addEventListener(

        "pointercancel",

        () => { start = null; }
    );

    renderer.domElement.addEventListener(

        "pointerup",

        event => {

            if (!start) return;

            const distance = Math.hypot(

                event.clientX - start[0],

                event.clientY - start[1]
            );

            start = null;

            if (distance > 7) return;

            const building = pick(event);

            if (building?.userData.panel) {

                openPanel(building.userData.panel);
            }
        }
    );

    renderer.domElement.addEventListener(

        "pointermove",

        event => {

            if (event.buttons) return;

            renderer.domElement.style.cursor =

                pick(event)

                    ? "pointer"

                    : "grab";
        }
    );
}

// =====================================================
// 42. 3D შენობების სახელების პოზიცია
// =====================================================

function updateWorldLabels() {

    if (!camera || !renderer) return;

    const width = $("#worldCanvas").clientWidth;

    const height = $("#worldCanvas").clientHeight;

    locationAnchors.forEach(anchor => {

        const position = new THREE.Vector3(

            0,

            anchor.height,

            0
        );

        anchor.group.localToWorld(position);

        position.project(camera);

        const x =
            (position.x * 0.5 + 0.5) * width;

        const y =
            (-position.y * 0.5 + 0.5) * height;

        const visible =

            position.z >= -1 &&

            position.z <= 1 &&

            x > 20 &&

            x < width - 20 &&

            y > 90 &&

            y < height - 90;

        anchor.label.hidden = !visible;

        anchor.label.style.left = x + "px";

        anchor.label.style.top = y + "px";
    });
}

// =====================================================
// 43. 3D ანიმაციები
// =====================================================

function animateWorld(timestamp) {

    requestAnimationFrame(animateWorld);

    if (!worldReady || !renderer) return;

    const dt = lastFrameTime

        ? Math.min(
            (timestamp - lastFrameTime) / 1000,
            0.05
        )

        : 0;

    lastFrameTime = timestamp;

    const reduce = reducedMotion();

    if (!reduce && !currentPanel) {

        cityTime += dt;
    }

    controls.update();

    if (!reduce && !currentPanel) {

        moveTrain();

        clouds.forEach(cloud => {

            cloud.mesh.position.x =

                cloud.x +

                Math.sin(

                    cityTime * 0.12 + cloud.phase

                ) * 3.5;
        });

        waterLines.forEach(wave => {

            wave.mesh.position.x =

                wave.x +

                Math.sin(

                    cityTime * 0.8 + wave.phase

                ) * 0.35;
        });

        if (worldCharacter) {

            worldCharacter.position.y =

                1.22 +

                Math.sin(cityTime * 2.4) * 0.045;
        }
    }

    renderer.render(scene, camera);

    updateWorldLabels();

    if (

        previewRenderer &&

        previewCharacter &&

        !$("#avatarPanel").hidden

    ) {

        if (!reduce) {

            previewCharacter.rotation.y +=
                dt * 0.4;
        }

        previewRenderer.render(

            previewScene,

            previewCamera
        );
    }
}

// =====================================================
// 44. 3D სამყაროს შექმნა
// =====================================================

async function startWorld() {

    setLoading(
        10,
        "ვამზადებთ 3D გარემოს..."
    );

    try {

        // დინამიკური ჩატვირთვა:
        // ბიბლიოთეკა მუშაობს 3D-ის გარეშეც.

        const modules = await Promise.race([

            Promise.all([

                import("three"),

                import(
                    "three/addons/controls/OrbitControls.js"
                )
            ]),

            new Promise((_, reject) => {

                setTimeout(() => {

                    reject(
                        new Error("3D loading timeout")
                    );

                }, 15000);
            })
        ]);

        THREE = modules[0];

        const OrbitControls =
            modules[1].OrbitControls;

        setLoading(
            35,
            "ვქმნით ქალაქის გარემოს..."
        );

        scene = new THREE.Scene();

        scene.background =
            new THREE.Color(0x9cd8e9);

        scene.fog = new THREE.Fog(

            0x9cd8e9,

            65,

            135
        );

        camera = new THREE.OrthographicCamera(

            -30, 30,

            20, -20,

            0.1, 250
        );

        camera.position.set(30, 29, 34);

        renderer = new THREE.WebGLRenderer({

            antialias: true,

            powerPreference: "high-performance"
        });

        renderer.shadowMap.enabled = true;

        renderer.shadowMap.type =
            THREE.PCFSoftShadowMap;

        renderer.outputColorSpace =
            THREE.SRGBColorSpace;

        renderer.toneMapping =
            THREE.ACESFilmicToneMapping;

        renderer.toneMappingExposure = 1.15;

        $("#worldCanvas").appendChild(
            renderer.domElement
        );

        // კამერის თავისუფალი მოძრაობა

        controls = new OrbitControls(

            camera,

            renderer.domElement
        );

        controls.target.set(0, 1.7, 0);

        controls.enableDamping = true;

        controls.dampingFactor = 0.07;

        controls.enablePan = false;

        controls.minPolarAngle = 0.35;

        controls.maxPolarAngle = 1.25;

        controls.minZoom = 0.65;

        controls.maxZoom = 2.5;

        controls.update();

        // განათება

        ambient = new THREE.HemisphereLight(

            0xfff3db,

            0x83a6ae,

            1.8
        );

        scene.add(ambient);

        sun = new THREE.DirectionalLight(

            0xffebcc,

            2.8
        );

        sun.position.set(-18, 28, 12);

        sun.castShadow = true;

        sun.shadow.mapSize.set(2048, 2048);

        sun.shadow.camera.left = -26;

        sun.shadow.camera.right = 26;

        sun.shadow.camera.top = 24;

        sun.shadow.camera.bottom = -24;

        sun.shadow.camera.near = 0.5;

        sun.shadow.camera.far = 85;

        sun.shadow.normalBias = 0.035;

        sun.shadow.bias = -0.0002;

        scene.add(sun);

        setLoading(
            60,
            "ვაშენებთ ბიბლიოთეკასა და სახლებს..."
        );

        createIsland();

        createPaths();

        createBuildings();

        createNature();

        createFountain();

        createFurniture();

        setLoading(
            80,
            "მატარებელი მოგზაურობისთვის ემზადება..."
        );

        createRailway();

        createTrain();

        moveTrain();

        createClouds();

        createStars();

        updateWorldCharacter();

        enableBuildingInteraction();

        resizeWorld();

        syncSettings();

        applyEnvironment();

        worldReady = true;

        renderer.render(scene, camera);

        updateWorldLabels();

        requestAnimationFrame(animateWorld);

        if (
            currentPanel?.id === "avatarPanel"
        ) {

            refresh3DAvatarPreview();
        }

        finishLoading();

    } catch (error) {

        console.error("3D გარემოს შეცდომა:", error);

        worldReady = false;

        controls?.dispose();

        renderer?.dispose();

        renderer = null;
        scene = null;
        camera = null;
        controls = null;

        $("#worldCanvas").replaceChildren();

        $("#loadingScreen").hidden = true;

        $(".camera-controls").hidden = true;

        $$(".location-label").forEach(label => {

            label.hidden = true;
        });

        notify(
            "3D გარემო ვერ ჩაიტვირთა. ბიბლიოთეკა მაინც ხელმისაწვდომია.",
            "📚"
        );

        if (!currentPanel) {

            openPanel("libraryPanel");
        }
    }
}

// =====================================================
// 45. საიტის გაშვება
// =====================================================

function initialize() {

    $("#profileAvatar").textContent =
        characters[state.character].icon;

    $("#saveProgressLocally").checked =
        state.persist;

    applyReadingSettings();

    updateStats();

    renderBooks();

    syncSettings();

    applyEnvironment();

    startWorld();
}

initialize();

// =====================================================
// წიგნის სამყარო — JavaScript-ის დასასრული
// =====================================================
