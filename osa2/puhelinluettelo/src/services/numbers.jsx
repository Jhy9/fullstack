import axios from 'axios'

const baseurl= "http://localhost:3001/persons"

const getNumbers=()=>axios.get(baseurl)

const addPerson=(person)=>axios.post(baseurl, person)

const deletePerson=(id)=>{
    const url= baseurl.concat(`/${id}`)
    return axios.delete(url)
}
const updateNumber=(person,number)=>{
    const url= baseurl.concat(`/${person.id}`)
    return axios.put(url,{...person,"number":number})
}

export default{getNumbers,addPerson,deletePerson,updateNumber}