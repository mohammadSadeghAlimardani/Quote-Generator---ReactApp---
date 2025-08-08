import { AiFillThunderbolt } from "react-icons/ai";
import "./App.css";
import { useState } from "react";
import data from "./data";

const App = () => {
    const [person, setPerson] = useState(null);
    const submitForm = (event) => {
        event.preventDefault();
        setPerson(data[parseInt(Math.random() * data.length)]);
    };
    return (
        <main className="quote-generator">
            <section>
                <h2 className="quote-title">click and see a excellent quote</h2>
                <form onSubmit={submitForm}>
                    <button type="submit" className="btn btn-success">
                        <AiFillThunderbolt />
                        generatre quote
                    </button>
                </form>
                {person ? (
                    <div className="person-info">
                        <img
                            src={person.image}
                            alt={person.author}
                            style={{
                                boxShadow: `4px -4px 2px 3px ${person.boxShadow}`,
                            }}
                        />
                        <h3>{person.author}</h3>
                        <p>{person.text}</p>
                    </div>
                ) : (
                    ""
                )}
            </section>
        </main>
    );
};

export default App;
