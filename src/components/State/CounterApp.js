import React, { Component } from 'react'

export default class CounterApp extends Component {
    constructor (props) {
        super(props);
        this.state = {count: 0};
            this.Increment = this.Increment.bind(this);
    }
    Increment(){
        this.setState({
            count: this.state.count + 1
        })
    }

    render() {
        return (
            <div>
                <h1>You can push the button many times</h1>
                <h2>{this.state.count}</h2>
                <button className="btn btn-primary" onClick={this.Increment}>Increment</button>
            </div>
        )
    }
}
