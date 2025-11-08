import "./App.css";
import React, { Component } from "react";
import CardList from "./components/card-list/CardList";
import SearchBox from "./components/SearBox/SearchBox";
class App extends Component {
  constructor() {
    super();
    this.state = {
      monster: [],
      serachField: "",
    };
  }
  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) => this.setState({ monster: users }));
  }
  handleChange = (e) => {
    this.setState({ serachField: e.target.value });
  };
  render() {
    const { monster, serachField } = this.state;
    const filteredMonster = monster.filter((monster) =>
      monster.name.toLowerCase().includes(serachField.toLowerCase())
    );
    return (
      <div className="App">
        <h1>Moster rolodex</h1>
        <SearchBox
          placeholder="search monster by name"
          handleChange={this.handleChange}
        />
        <CardList monster={filteredMonster} />
      </div>
    );
  }
}
export default App;
