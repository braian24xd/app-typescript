const diferenceYears = (birth: string) : number => {
    const currentDate = new Date()
    const birthDate = new Date(birth)

    const diferenceDate = currentDate.getTime() - birthDate.getTime()

    const setFormat = diferenceDate / (1000 * 60 * 60 * 24 * 365.25)
    const years = Math.floor(setFormat)
    return years
}

console.log(diferenceYears('1990/02/25'))