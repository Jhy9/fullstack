import { useState, useEffect } from 'react'
import numberService from './services/numbers'

const PersonForm =(props)=>{
  return(
    <form onSubmit={props.addNumber}>
      <div>
        <p>name: 
          <input value = {props.name}
          onChange= {props.nameChanger}/>
        </p>
        <p>number: 
          <input value = {props.number}
          onChange= {props.numberChanger}/>
        </p>
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )}


const PrintList=(props)=> {
  const toShow = props.persons.filter(entry => entry.name.toLowerCase().includes(props.filter.toLowerCase()))
  return (
    <ul>
      {toShow.map(entry => 
        <li key= {entry.name}>
          {entry.name} {entry.number} <button onClick={()=>props.removeP(entry.id, entry.name)}>delete</button>
        </li>
      )}
    </ul>
  )
}

const Filter=(props)=>{
  return(
    <p>filter shown with <input value={props.filter} onChange={props.filterChanger}/></p>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filterVal, changeFilter] = useState('')

  useEffect(()=>{
    numberService
      .getNumbers()
      .then(response => setPersons(response.data))
  },[])

  const addNumber=(event)=>{
    event.preventDefault()
    const newP = {name: newName, number:newNumber}
    const searchPResult =persons.find(entry=> entry.name === newName)
    const cont = (searchPResult)
      ? replaceNumber(searchPResult)
      :numberService
        .addPerson(newP)
        .then(response => setPersons(persons.concat(response.data)))
  }
  const replaceNumber=(person)=>{
    if (window.confirm(`${person.name} is already added to phonebook, replace the old number with new one?`)){
      numberService
        .updateNumber(person, newNumber)
        .then(response=>{
          setPersons(persons.map(p => p.id!==person.id?p:response.data))
        })
    }
  }
  const removeP=(id,name)=>{
    if(window.confirm(`Delete ${name} ?`)){
      numberService
        .deletePerson(id)
        .then(response =>{
          setPersons(
            persons.filter(entry=>entry.id!==response.data.id)    
          )}
        )         
    }
  }
  const handleNameChange=(event)=> setNewName(event.target.value)
  const handleNumberChange=(event)=> setNewNumber(event.target.value)
  const handleFilterChange=(event)=> changeFilter(event.target.value)

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter={filterVal} filterChanger={handleFilterChange}/>
      <h2>add new</h2>
      <PersonForm number={newNumber} name={newName} nameChanger={handleNameChange} numberChanger={handleNumberChange} addNumber={addNumber}/>
      <h2>Numbers</h2>
      <PrintList persons={persons} filter={filterVal} removeP={removeP}/>
    </div>
    
  )
}

export default App