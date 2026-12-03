import colors from "../constants/colorsForMoods"

const getMoodDataFromMood = (mood)=>{

    return colors.map(color=>{
        if(color.mood === mood){
            return color
        }
    })
}

export default getMoodDataFromMood