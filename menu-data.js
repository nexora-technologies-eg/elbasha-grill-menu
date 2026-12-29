/* بيانات منيو مشويات الباشا – EL BASHA GRILL (مشتركة بين المنيو ولوحة التحكم) */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'elbasha_menu_v2';
  var PASS_SESSION_KEY = 'elbasha_admin_pass';

  var DEFAULT_DATA = {
  "version": 2,
  "settings": {
    "nameAr": "مشويات الباشا",
    "nameEn": "EL BASHA GRILL",
    "slogan": "مشويات الباشا... أنت الباشا",
    "hint": "اختر أصنافك وأرسل طلبك على واتساب مباشرة",
    "notice": "",
    "whatsapp": "201007475474",
    "phone": "01007475474",
    "facebook": "https://www.facebook.com/share/1QFfQHdXKm/",
    "instagram": "https://www.instagram.com/elbasha_grill?psln=amR6Zm90Z3o0cGFy",
    "address": "",
    "hours": "",
    "currency": "جنيه",
    "deliveryFeeNote": "الإجمالي لا يشمل رسوم التوصيل (إن وجدت)",
    "ordering": true
  },
  "sections": [
    {
      "id": "trays",
      "title": "الصواني",
      "note": "جميع الصواني مضاف إليها أرز + سلطات",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "trays_1",
              "n": "صينية التريبل",
              "avail": true,
              "featured": false,
              "badge": "من 3 إلى 4 أفراد",
              "dLabel": "",
              "d": "3 ربع فراخ مشوي + 3 أصابع كفتة + ورقة سجق",
              "p": 650
            },
            {
              "id": "trays_2",
              "n": "صينية الصحاب",
              "avail": true,
              "featured": false,
              "badge": "من 5 إلى 6 أفراد",
              "dLabel": "",
              "d": "5 ربع فراخ مشوي + ثلث طرب + ثلث كفتة + ثلث ستيك",
              "p": 1500
            },
            {
              "id": "trays_3",
              "n": "صينية اللمة",
              "avail": true,
              "featured": false,
              "badge": "من 7 إلى 9 أفراد",
              "dLabel": "",
              "d": "ثلث كباب + ثلث كفتة + ثلث طرب + نصف ستيك + نصف تندوري + ورقة كبدة + ورقة سجق",
              "p": 2500
            }
          ]
        }
      ]
    },
    {
      "id": "singles",
      "title": "وجبات الفراخ",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "singles_4",
              "n": "ربع فرخة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 120
            },
            {
              "id": "singles_5",
              "n": "وجبة كفتة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 150
            },
            {
              "id": "singles_6",
              "n": "وجبة ستيك",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 190
            },
            {
              "id": "singles_7",
              "n": "وجبة ميكس",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 230
            },
            {
              "id": "singles_8",
              "n": "ورقة كبدة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 200
            },
            {
              "id": "singles_9",
              "n": "ورقة سجق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 220
            }
          ]
        }
      ]
    },
    {
      "id": "pizza",
      "title": "البيتزا",
      "note": "حجم وسط وحجم كبير",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "pizza_10",
              "n": "بيتزا مارجريتا",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  80
                ],
                [
                  "كبير",
                  120
                ]
              ]
            },
            {
              "id": "pizza_11",
              "n": "بيتزا خضروات",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  85
                ],
                [
                  "كبير",
                  125
                ]
              ]
            },
            {
              "id": "pizza_12",
              "n": "بيتزا لحمة مفروم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_13",
              "n": "بيتزا سجق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_14",
              "n": "بيتزا بسطرمة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  120
                ],
                [
                  "كبير",
                  160
                ]
              ]
            },
            {
              "id": "pizza_15",
              "n": "بيتزا هوت دوج",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_16",
              "n": "بيتزا مشكل لحوم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  130
                ],
                [
                  "كبير",
                  170
                ]
              ]
            },
            {
              "id": "pizza_17",
              "n": "بيتزا مشكل جبن",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_18",
              "n": "بيتزا فراخ",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_19",
              "n": "بيتزا شنيتشل طاووق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  130
                ],
                [
                  "كبير",
                  170
                ]
              ]
            },
            {
              "id": "pizza_20",
              "n": "بيتزا استربس",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  120
                ],
                [
                  "كبير",
                  160
                ]
              ]
            },
            {
              "id": "pizza_21",
              "n": "بيتزا بانيه",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  110
                ],
                [
                  "كبير",
                  150
                ]
              ]
            },
            {
              "id": "pizza_22",
              "n": "بيتزا مشكل فراخ",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  130
                ],
                [
                  "كبير",
                  170
                ]
              ]
            },
            {
              "id": "pizza_23",
              "n": "بيتزا تونة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  130
                ],
                [
                  "كبير",
                  170
                ]
              ]
            },
            {
              "id": "pizza_24",
              "n": "بيتزا جمبري",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  210
                ],
                [
                  "كبير",
                  270
                ]
              ]
            },
            {
              "id": "pizza_25",
              "n": "بيتزا سبيط",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  190
                ],
                [
                  "كبير",
                  250
                ]
              ]
            },
            {
              "id": "pizza_26",
              "n": "بيتزا سي فود",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "وسط",
                  210
                ],
                [
                  "كبير",
                  270
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "grills",
      "title": "المشاوي",
      "note": "الأسعار حسب الحجم: ربع / ثلث / نصف / كيلو",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "grills_27",
              "n": "كفتة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ربع",
                  215
                ],
                [
                  "ثلث",
                  280
                ],
                [
                  "نصف",
                  400
                ],
                [
                  "كيلو",
                  800
                ]
              ]
            },
            {
              "id": "grills_28",
              "n": "كبدة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ربع",
                  170
                ],
                [
                  "ثلث",
                  220
                ],
                [
                  "نصف",
                  300
                ],
                [
                  "كيلو",
                  600
                ]
              ]
            },
            {
              "id": "grills_29",
              "n": "كباب",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ربع",
                  240
                ],
                [
                  "ثلث",
                  320
                ],
                [
                  "نصف",
                  450
                ],
                [
                  "كيلو",
                  900
                ]
              ]
            },
            {
              "id": "grills_30",
              "n": "طرب",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ربع",
                  240
                ],
                [
                  "ثلث",
                  320
                ],
                [
                  "نصف",
                  450
                ],
                [
                  "كيلو",
                  900
                ]
              ]
            },
            {
              "id": "grills_31",
              "n": "ستيك",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ربع",
                  240
                ],
                [
                  "ثلث",
                  320
                ],
                [
                  "نصف",
                  450
                ],
                [
                  "كيلو",
                  900
                ]
              ]
            },
            {
              "id": "grills_32",
              "n": "ريش",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ثلث",
                  400
                ],
                [
                  "نصف",
                  550
                ],
                [
                  "كيلو",
                  1100
                ]
              ]
            },
            {
              "id": "grills_33",
              "n": "مشكل",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "ثلث",
                  300
                ],
                [
                  "نصف",
                  425
                ],
                [
                  "كيلو",
                  850
                ]
              ]
            },
            {
              "id": "grills_34",
              "n": "شيش طاووق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "نصف",
                  300
                ],
                [
                  "كيلو",
                  600
                ]
              ]
            },
            {
              "id": "grills_35",
              "n": "فرخة تندوري",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "نصف",
                  300
                ],
                [
                  "كيلو",
                  600
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "chicken",
      "title": "الفراخ المشوية",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "chicken_36",
              "n": "فرخة مشوية بالعظم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 360
            },
            {
              "id": "chicken_37",
              "n": "فرخة مشوية مخلية",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 380
            }
          ]
        }
      ]
    },
    {
      "id": "crepe",
      "title": "الكريب",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "crepe_38",
              "n": "كريب بطاطس",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 60
            },
            {
              "id": "crepe_39",
              "n": "كريب بانيه",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "crepe_40",
              "n": "كريب كرسبي (استربس بارد)",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "crepe_41",
              "n": "كريب زنجر (استربس حار)",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "crepe_42",
              "n": "كريب سوبر كرانشي",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 100
            },
            {
              "id": "crepe_43",
              "n": "كريب سوبر سوبريم زنجر",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 110
            },
            {
              "id": "crepe_44",
              "n": "كريب فاهيتا",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 100
            },
            {
              "id": "crepe_45",
              "n": "كريب شنيتشل",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 110
            },
            {
              "id": "crepe_46",
              "n": "كريب مشكل فراخ",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 120
            },
            {
              "id": "crepe_47",
              "n": "كريب بسطرمة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "crepe_48",
              "n": "كريب مشكل لحوم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 120
            },
            {
              "id": "crepe_49",
              "n": "كريب هوت دوج",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 75
            },
            {
              "id": "crepe_50",
              "n": "كريب مشكل جبن",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 80
            },
            {
              "id": "crepe_51",
              "n": "كريب رومي",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 70
            }
          ]
        }
      ]
    },
    {
      "id": "crepe-mixes",
      "title": "ميكسات الكريب",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "crepe-mixes_52",
              "n": "كريب تشيكن تربو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "استربس + مشوي صدور + شيدر",
              "p": 130
            },
            {
              "id": "crepe-mixes_53",
              "n": "كريب ميت فاير",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "هوت دوج + سجق + بسطرمة + تكساس",
              "p": 140
            },
            {
              "id": "crepe-mixes_54",
              "n": "كريب تشيكن بوم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "كوردن بلو + فاهيتا صدور فراخ + رومي مدخن + شيدر",
              "p": 160
            },
            {
              "id": "crepe-mixes_55",
              "n": "كريب ميكس هوت",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "ميكس فراخ حار + قطعة سماش + هالوبينو + باربيكيو",
              "p": 180
            }
          ]
        }
      ]
    },
    {
      "id": "savory",
      "title": "الفطير الحادق",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "savory_56",
              "n": "فطيرة خضروات",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 130
            },
            {
              "id": "savory_57",
              "n": "فطيرة ميكس جبن",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 160
            },
            {
              "id": "savory_58",
              "n": "فطيرة مفروم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 170
            },
            {
              "id": "savory_59",
              "n": "فطيرة سجق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 180
            },
            {
              "id": "savory_60",
              "n": "فطيرة تشيكن رانش",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 180
            },
            {
              "id": "savory_61",
              "n": "فطيرة تشيكن باربيكيو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 180
            },
            {
              "id": "savory_62",
              "n": "فطيرة بسطرمة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 180
            },
            {
              "id": "savory_63",
              "n": "فطيرة شنيتشل طاووق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 190
            },
            {
              "id": "savory_64",
              "n": "فطيرة ميكس لحوم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 200
            },
            {
              "id": "savory_65",
              "n": "فطيرة سبيط",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 250
            },
            {
              "id": "savory_66",
              "n": "فطيرة جمبري",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 270
            },
            {
              "id": "savory_67",
              "n": "فطيرة سي فود",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 270
            }
          ]
        }
      ]
    },
    {
      "id": "sweet",
      "title": "الفطير الحلو",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "sweet_68",
              "n": "فطيرة سكر",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 60
            },
            {
              "id": "sweet_69",
              "n": "فطيرة بغاشة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 70
            },
            {
              "id": "sweet_70",
              "n": "فطيرة كاسترد",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 70
            },
            {
              "id": "sweet_71",
              "n": "فطيرة قشطة وعسل",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 110
            },
            {
              "id": "sweet_72",
              "n": "فطيرة شيكولاتة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 110
            },
            {
              "id": "sweet_73",
              "n": "فطيرة لوتس",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 110
            },
            {
              "id": "sweet_74",
              "n": "فطيرة بيستاشيو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 170
            },
            {
              "id": "sweet_75",
              "n": "فطيرة الباشا",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 200
            }
          ]
        }
      ]
    },
    {
      "id": "sandwiches",
      "title": "السندوتشات",
      "note": "الأسعار حسب نوع الخبز: بلدي / الباشا / فرنساوي",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "sandwiches_76",
              "n": "ساندوتش كبدة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  30
                ],
                [
                  "الباشا",
                  30
                ],
                [
                  "فرنساوي",
                  40
                ]
              ]
            },
            {
              "id": "sandwiches_77",
              "n": "ساندوتش كفتة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  50
                ],
                [
                  "الباشا",
                  50
                ],
                [
                  "فرنساوي",
                  70
                ]
              ]
            },
            {
              "id": "sandwiches_78",
              "n": "ساندوتش سجق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  40
                ],
                [
                  "الباشا",
                  40
                ],
                [
                  "فرنساوي",
                  50
                ]
              ]
            },
            {
              "id": "sandwiches_79",
              "n": "ساندوتش طرب",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  60
                ],
                [
                  "الباشا",
                  60
                ],
                [
                  "فرنساوي",
                  80
                ]
              ]
            },
            {
              "id": "sandwiches_80",
              "n": "ساندوتش ستيك",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  85
                ],
                [
                  "الباشا",
                  85
                ],
                [
                  "فرنساوي",
                  100
                ]
              ]
            },
            {
              "id": "sandwiches_81",
              "n": "ساندوتش شنيتشل طاووق",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  75
                ],
                [
                  "الباشا",
                  75
                ],
                [
                  "فرنساوي",
                  90
                ]
              ]
            },
            {
              "id": "sandwiches_82",
              "n": "ساندوتش شنيتشل تندوري",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "بلدي",
                  75
                ],
                [
                  "الباشا",
                  75
                ],
                [
                  "فرنساوي",
                  90
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "hawawshi",
      "title": "الحواوشي",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "hawawshi_83",
              "n": "حواوشي",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 50
            },
            {
              "id": "hawawshi_84",
              "n": "حواوشي جبنة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 65
            }
          ]
        }
      ]
    },
    {
      "id": "smash",
      "title": "سماش ساندوتش",
      "note": "الحجم: عادي / سبيشيال",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "cards",
          "items": [
            {
              "id": "smash_85",
              "n": "سماش كلاسيك",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "عادي",
                  100
                ],
                [
                  "سبيشيال",
                  150
                ]
              ]
            },
            {
              "id": "smash_86",
              "n": "سماش هالوبينو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "عادي",
                  110
                ],
                [
                  "سبيشيال",
                  160
                ]
              ]
            },
            {
              "id": "smash_87",
              "n": "سماش باك فاير",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "عادي",
                  120
                ],
                [
                  "سبيشيال",
                  170
                ]
              ]
            },
            {
              "id": "smash_88",
              "n": "سماش مشروم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "s": [
                [
                  "عادي",
                  110
                ],
                [
                  "سبيشيال",
                  160
                ]
              ]
            },
            {
              "id": "smash_89",
              "n": "سماش الباشا",
              "avail": true,
              "featured": true,
              "badge": "",
              "dLabel": "المكونات",
              "d": "2 قطعة + قطعة شيدر + قطعة بيكون + بصل مكرمل",
              "p": 190
            }
          ]
        }
      ]
    },
    {
      "id": "extras",
      "title": "الإضافات",
      "note": "",
      "visible": true,
      "groups": [
        {
          "title": "",
          "kind": "rows",
          "items": [
            {
              "id": "extras_90",
              "n": "باكيت بطاطس",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 35
            },
            {
              "id": "extras_91",
              "n": "بطاطس شيدر",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 50
            },
            {
              "id": "extras_92",
              "n": "بطاطس هالوبينو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 50
            },
            {
              "id": "extras_93",
              "n": "بطاطس سماش",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "extras_94",
              "n": "تشيكن فرايز",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 90
            },
            {
              "id": "extras_95",
              "n": "صوص شيدر",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 25
            },
            {
              "id": "extras_96",
              "n": "صوص رانش",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 25
            },
            {
              "id": "extras_97",
              "n": "صوص باربيكيو",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 25
            },
            {
              "id": "extras_98",
              "n": "طحينة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 15
            },
            {
              "id": "extras_99",
              "n": "سلطة خضراء",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 15
            },
            {
              "id": "extras_100",
              "n": "ويسكي حلال",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 10
            },
            {
              "id": "extras_101",
              "n": "موزاريلا",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 30
            },
            {
              "id": "extras_102",
              "n": "لحوم",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 40
            },
            {
              "id": "extras_103",
              "n": "إضافة جبنة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 50
            },
            {
              "id": "extras_104",
              "n": "إضافة شرقي",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 60
            },
            {
              "id": "extras_105",
              "n": "إضافة مكسرات",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 50
            },
            {
              "id": "extras_106",
              "n": "مياه صغيرة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 10
            },
            {
              "id": "extras_107",
              "n": "مياه كبيرة",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 15
            },
            {
              "id": "extras_108",
              "n": "مشروب غازي",
              "avail": true,
              "featured": false,
              "badge": "",
              "dLabel": "",
              "d": "",
              "p": 25
            }
          ]
        }
      ]
    }
  ]
};

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function normalize(data) {
    var base = clone(DEFAULT_DATA);
    if (!data || typeof data !== 'object') return base;

    var s = Object.assign({}, base.settings, (data.settings && typeof data.settings === 'object') ? data.settings : {});
    delete s.adminPass;
    if (s.ordering === undefined) s.ordering = true;
    if (typeof s.currency !== 'string' || !s.currency.trim()) s.currency = 'جنيه';

    var rawSecs = Array.isArray(data.sections) ? data.sections : base.sections;
    var secs = rawSecs.map(function (sec, sIdx) {
      var sid = (sec && sec.id) ? String(sec.id) : ('sec_' + sIdx);
      var groups = Array.isArray(sec && sec.groups) ? sec.groups : [];
      return {
        id: sid,
        title: String((sec && sec.title) || 'قسم جديد'),
        note: String((sec && sec.note) || ''),
        visible: sec && sec.visible === false ? false : true,
        groups: groups.map(function (g) {
          var items = Array.isArray(g && g.items) ? g.items : [];
          return {
            title: String((g && g.title) || ''),
            kind: (g && g.kind === 'rows') ? 'rows' : 'cards',
            items: items.map(function (it, iIdx) {
              var obj = {
                id: String((it && it.id) || (sid + '_' + iIdx + '_' + Math.random().toString(36).slice(2, 5))),
                n: String((it && it.n) || 'صنف جديد'),
                avail: it && it.avail === false ? false : true,
                featured: Boolean(it && it.featured),
                badge: String((it && it.badge) || ''),
                dLabel: String((it && it.dLabel) || ''),
                d: String((it && it.d) || '')
              };
              if (it && Array.isArray(it.s) && it.s.length) {
                obj.s = it.s.map(function (x) {
                  return [String(x[0] || ''), Math.max(0, Number(x[1]) || 0)];
                });
              } else {
                obj.p = Math.max(0, Number(it && it.p) || 0);
              }
              return obj;
            })
          };
        })
      };
    });

    return {
      version: 2,
      updatedAt: data.updatedAt || null,
      settings: s,
      sections: secs
    };
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) { /* ignore */ }
    return clone(DEFAULT_DATA);
  }

  function saveLocal(data) {
    var clean = normalize(data);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch (e) { /* ignore */ }
    return clean;
  }

  function resetLocal() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) { /* ignore */ }
    return clone(DEFAULT_DATA);
  }

  function syncRemote() {
    return fetch('/api/menu', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) return { data: null, kvBound: false, empty: false };
        return res.json().then(function (body) {
          if (body && Array.isArray(body.sections)) {
            var clean = saveLocal(body);
            return { data: clean, kvBound: true, empty: false };
          }
          return {
            data: null,
            kvBound: Boolean(body && body.kvBound),
            empty: Boolean(body && body.empty),
            mode: body && body.mode
          };
        });
      })
      .catch(function () {
        return { data: null, kvBound: false, empty: false, offline: true };
      });
  }

  function saveRemote(data, pass) {
    var clean = saveLocal(data);
    var token = pass || '';
    if (!token && typeof sessionStorage !== 'undefined') {
      try { token = sessionStorage.getItem(PASS_SESSION_KEY) || ''; } catch (e) {}
    }
    if (!token) return Promise.resolve({ ok: false, error: 'NO_SESSION' });

    return fetch('/api/menu', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-admin-pass': token
      },
      body: JSON.stringify(clean)
    })
      .then(function (res) {
        return res.json().then(function (body) {
          if (body && body.updatedAt) {
            clean.updatedAt = body.updatedAt;
            saveLocal(clean);
          }
          return Object.assign({ status: res.status }, body);
        });
      })
      .catch(function () {
        return { ok: false, error: 'NETWORK' };
      });
  }

  root.ELBASHA_STORE = {
    STORAGE_KEY: STORAGE_KEY,
    PASS_SESSION_KEY: PASS_SESSION_KEY,
    cloneDefault: function () { return clone(DEFAULT_DATA); },
    normalize: normalize,
    load: loadLocal,
    saveLocal: saveLocal,
    resetLocal: resetLocal,
    syncRemote: syncRemote,
    save: saveRemote,
    uid: uid
  };

  /* توافق خلفي مع القراءة المباشرة */
  root.MENU = clone(DEFAULT_DATA.sections);
})(window);
