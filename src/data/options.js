// Drop-down choices. Edit these lists to match your business.
const count=Array.from({length:10},(_,i)=>String(i+1))
export const options={
 gender:['Male','Female'],
 breed:['Labrador Retriever','Golden Retriever','German Shepherd','Pomeranian','Shih Tzu','Beagle','Pug','Indian Pariah','Persian Cat','Indian Cat','Mixed Breed','Other'],
 age:['Below 6 months','6 to 12 months','1 to 3 years','4 to 7 years','8 years and above'],
 groomingService:['Bath and Blow Dry','Haircut and Styling','Nail Trimming','Ear Cleaning','Full Grooming'],
 pets:count,
 endTime:['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'],
 food:['Dry food','Wet food','Home-cooked food','Mixed','Food provided by owner'],
 feeding:['Once a day','Twice a day','Three times a day'],
 social:['Yes','Sometimes','No','Not sure'],
 experience:['No previous training','Some basic training','Professionally trained before'],
}