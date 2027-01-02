const l = (s) => s.split('|')

export const contact = {
  phone: import.meta.env.VITE_PHONE || '+91 98849 80332',
  email: import.meta.env.VITE_EMAIL || 'elitepetcareindiapetgrooming@gmail.com',
  address:
    import.meta.env.VITE_ADDRESS ||
    'No 11, Thattankulam Road, Madhavaram, Chennai - 600060, Tamil Nadu, India',
  instagram:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/elite_pet_care_india',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919884980332',
}

export const groomingServices = [] // add names here to turn the text box into a dropdown

const owner = "parent|Full Name;mobile|Mobile Number|tel;email|Email Address|email;"
const dog = "pet|Dog's Name;breed|Breed;age|Age;gender|Gender|Male,Female;"

const petFaq = [
  ["Do I need to book grooming in advance?", "Yes. Advance booking is recommended to secure your preferred appointment."],
  ["Can I book grooming and boarding together?", "Yes. You can submit requests for both services, subject to availability."],
  ["What should I bring for boarding?", "Please bring your pet's vaccination records, food requirements and any essential personal items."],
  ["Can I choose my boarding dates?", "Yes. Select your preferred check-in and check-out dates during reservation."],
  ["Will I receive updates during boarding?", "Please discuss the available pet update arrangements with our team."],
]

const petWhy = l(
  'Dedicated pet care services|Professional grooming attention|Comfortable boarding facilities|Individual care and attention|Hygiene-focused environment|Pet-friendly service experience|Convenient advance booking'
)

export const services = {
  grooming: {
    name: 'Pet Grooming',
    price: 1500, // <-- ADDED PRICE
    title: 'Fresh Looks. Happy Paws. Healthy Pets!',
    intro: 'Give your pet the care and attention they deserve with our professional grooming services.',
    why: petWhy,
    faqs: petFaq,
    note: 'Appointments are subject to availability and confirmation.',
    cta: 'Their comfort is our priority. Your trust is our promise.',
    submit: 'Book Grooming Appointment',
    fields:
      owner +
      "pet|Pet Name;breed|Breed;age|Age;gender|Gender|Male,Female;groomingService|Select Grooming Service;date|Preferred Date|date;time|Preferred Time Slot|time;requirements|Special Grooming Requirements|area?",
  },

  boarding: {
    name: 'Pet Boarding',
    price: 1500, // <-- ADDED PRICE
    title: "Your Pet's Second Home While You're Away!",
    intro:
      "Planning a vacation, business trip or family function? Leave your beloved companion in a caring and comfortable environment. We aim to make every boarding stay happy and comfortable.",
    includes: l(
      'Comfortable accommodation|Regular feeding according to provided instructions|Daily supervised activities|Dedicated attention and care|Scheduled exercise and playtime|Rest and relaxation space|Regular updates for pet parents'
    ),
    why: petWhy,
    faqs: petFaq,
    note: 'Reservations are confirmed based on accommodation availability and applicable advance payment.',
    cta: 'Give your furry family member the comfort and care they deserve.',
    submit: 'Reserve Boarding Slot',
    fields:
      owner.replace('Mobile', 'Contact') +
      "pet|Pet Name;breed|Breed;age|Age;gender|Gender|Male,Female;vaccination|Vaccination Details|area;date|Check-in Date|date;time|Check-in Time|time;endDate|Check-out Date|date;endTime|Check-out Time|time;pets|Number of Pets|number;food|Food Preferences|area;feeding|Feeding Schedule|area;medication|Medication Requirements, if any|area?;care|Special Care Instructions|area?;emergency|Emergency Contact Details",
  },

  birthday: {
    name: 'Birthday Celebrations',
    title: 'Every Paw Deserves a Birthday Celebration!',
    intro:
      "Your dog isn't just a pet. They're family! Celebrate with a beautifully decorated party filled with love, games, treats, pet-friendly cake and unforgettable memories.",
    includes: l(
      'Beautiful birthday decorations|Dog-friendly cakes and treats|Birthday photo opportunities|Fun games and activities|Comfortable pet-friendly environment|Special memories with your furry family'
    ),
    packages: [
      [
        'Mini Paw Party',
        1499,
        '1 hour · max 5 members',
        'Birthday-themed decorations|Pet birthday cap and accessories|Pet-friendly birthday cake, ½ kg|Birthday photo session|Special birthday treats',
      ],
      [
        'Premium Paw Celebration',
        1999,
        '1 hour · max 8 members',
        'Premium birthday decorations|Customized birthday backdrop|Pet-friendly cake, ½ kg or 1 kg|Birthday outfit and accessories|Fun games and activities|Birthday photo session|Special return gifts',
      ],
      [
        'Royal Paw Celebration',
        2699,
        '1 hour · max 10 members',
        'Luxury birthday party setup|Customized theme decorations|Premium pet-friendly cake, ½ kg or 1 kg|Birthday outfit and accessories|Dedicated playtime and activities, ½ hour|Birthday photo session|Special treats and return gifts',
      ],
    ],
    why: l(
      'Pet-focused celebration experience|Customized birthday themes|Safe and comfortable environment|Special attention to every furry guest|Memorable moments for pet parents'
    ),
    faqs: [
      ["Can I customize the birthday theme?", "Yes! You can discuss your preferred theme, colours and decorations with our team."],
      ["Are the birthday cakes safe for dogs?", "We arrange pet-friendly birthday cakes and treats."],
      ["Can I bring other dogs to the celebration?", "Yes, subject to venue capacity and prior confirmation."],
      ["Do I need to book in advance?", "Advance booking is recommended to secure your preferred date and time."],
      ["Can I reschedule my booking?", "Rescheduling is subject to availability and the applicable booking policy."],
    ],
    note: 'Your booking will be confirmed after our team checks slot availability.',
    cta: 'Make their birthday a memory worth keeping!',
    submit: 'Confirm Booking Request',
    fields:
      owner.replace('Full', "Parent's") +
      dog +
      'date|Date of Celebration|date;time|Preferred Time Slot|time;package|Birthday Package|Mini Paw Party,Premium Paw Celebration,Royal Paw Celebration;pets|Number of Pets Attending|number;theme|Special Requests or Birthday Theme|area?',
  },

  training: {
    name: 'Dog Training',
    price: 1500, // <-- ADDED PRICE
    title: 'A Well-Behaved Dog Starts With the Right Training!',
    intro:
      'Professional behaviour and obedience training that builds confidence, discipline, positive habits and a stronger bond. Training window: Monday–Friday, 7:00 AM–9:00 AM. Duration is as per the selected plan; individual session timing and batch allocation will be confirmed by our team. Limited morning slots.',
    groups: [
      ['Basic Obedience', 'Sit|Stay|Come|Down|Heel|Leave It'],
      [
        'Behaviour Training',
        'Excessive barking management|Jumping on people|Leash pulling|Unwanted chewing|Improving social behaviour|Building calm behaviour',
      ],
      [
        'Walking & Leash',
        'Proper leash manners|Controlled walking|Following owner commands|Outdoor walking discipline',
      ],
      [
        'Socialisation',
        'Positive interaction with other dogs|Building confidence|Reducing fear and anxiety responses|Improving social adaptability',
      ],
      [
        'Owner & Dog Communication',
        'Understanding dog body language|Positive reinforcement techniques|Consistent command practice|Building trust and bonding',
      ],
    ],
    why: l(
      'Professional and patient approach|Positive reinforcement-based learning|Individual attention to every dog|Long-term behavioural improvement|Guidance for pet parents|Structured obedience training'
    ),
    faqs: [
      ["At what age can my dog start training?", "Training can be adapted to your dog's age, development and learning needs."],
      ["Can you train dogs with aggressive behaviour?", "Behavioural concerns can be assessed individually. Plans depend on the dog's needs and triggers."],
      ["Do you provide basic obedience training?", "Yes! Basic commands, walking manners and everyday obedience are included."],
      ["What are the training timings?", "Monday to Friday, 7:00 AM to 9:00 AM."],
      ["Is advance booking required?", "Yes. Morning slots are limited."],
    ],
    note: 'Our team will contact you to discuss requirements and confirm the slot.',
    cta: "Start your dog's training journey today!",
    submit: 'Submit Booking Request',
    fields:
      owner +
      dog +
      'training|Training Type|Basic Obedience,Behaviour Correction,Leash Training,Socialisation,Complete Training Program;challenges|Current Behaviour Challenges|area;experience|Previous Training Experience|area;date|Preferred Start Date (Mon–Fri)|date;concerns|Specific behavioural concerns?|area?;extra|Additional Requirements|area?',
  },

  playtime: {
    name: 'Dog Playtime',
    title: 'Paws, Play & Happy Hours!',
    intro:
      'Dedicated, supervised, pre-booked play sessions, starting at ₹299. Free or unlimited play is not available. Minimum booking: 1 hour.',
    includes: l(
      'Interactive play activities|Physical exercise and movement|Fun toys and engaging activities|Supervised play sessions|Comfortable play environment|Opportunities for social interaction'
    ),
    packages: [
      [
        'Paw Play',
        299,
        '1 hour · starting price',
        '1-hour reserved play session|Meet and interact with other dogs|Supervised group play|Build social confidence|Positive play experiences',
      ],
      [
        'Happy Paws',
        499,
        '2 hours',
        '2-hour reserved play session|Meet and interact with other dogs|Supervised group play|Build social confidence|Positive play experiences|Physical movement|Fun obstacle activities|Ball games|Interactive play sessions',
      ],
      [
        'Ultimate Paws',
        799,
        '3 hours',
        '3-hour reserved play session|Meet and interact with other dogs|Supervised group play|Build social confidence|Positive play experiences|Physical movement|Fun obstacle activities|Ball games|Interactive play sessions|Comfortable resting area|Water breaks|Relaxation time after play|Supervised play environment',
      ],
    ],
    why: l(
      'Dedicated dog play facilities|Pre-booked play sessions|Supervised activities|Fun and engaging environment|Quality playtime experience|Special attention to every furry guest'
    ),
    faqs: [
      ["What is the minimum booking duration?", "1 hour."],
      ["What is the starting price?", "₹299 for 1 hour."],
      ["Is free play available?", "No. All play sessions require advance booking and payment."],
      ["Can I extend my booking?", "Yes, subject to availability and applicable charges."],
      ["Do I need to book in advance?", "Yes, to secure your preferred slot."],
    ],
    note: 'Slots are subject to availability. Confirmation is provided after payment and reservation approval.',
    cta: 'Let the pawsome moments begin!',
    submit: 'Reserve Your Slot Now',
    fields:
      owner.replace('Mobile', 'Contact') +
      dog +
      'date|Booking Date|date;time|Preferred Time Slot|time;package|Duration|Paw Play,Happy Paws,Ultimate Paws;pets|Number of Dogs|number;social|Does your dog enjoy playing with other dogs?;requirements|Special requirements|area?;concerns|Behavioural concerns|area?',
  },
}