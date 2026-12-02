
import React from "react";
import "./App.css";

class App extends React.Component {
    constructor() {
        super();

        this.state = {
            issues: [],
            issue: "",
            status: "Open"
        };

        this.addIssue = this.addIssue.bind(this);
    }

    componentDidMount() {
        this.setState({
            issues: [
                { id: 1, issue: "Login Error", status: "Open" },
                { id: 2, issue: "Page Error", status: "Closed" }
            ]
        });
    }

    addIssue(e) {
        e.preventDefault();

        if (this.state.issue.trim() === "") {
            return;
        }

        var issues = this.state.issues;

        this.setState({
            issues: [
                ...issues,
                {
                    id: issues.length + 1,
                    issue: this.state.issue,
                    status: this.state.status
                }
            ],
            issue: "",
            status: "Open"
        });
    }

    render() {
        return (
            <div className="app-container">

                <h1>Issue Tracker</h1>

                <p className="subtitle">
                    Manage and track your issues easily
                </p>

                <hr />

                <h2>Issue Details</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Issue</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            this.state.issues.map(function(issue) {
                                return (
                                    <tr key={issue.id}>
                                        <td>{issue.id}</td>
                                        <td>{issue.issue}</td>
                                        <td>
                                            <span className={
                                                issue.status === "Open"
                                                ? "open-status"
                                                : "closed-status"
                                            }>
                                                {issue.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        }
                    </tbody>
                </table>

                <h2>Add New Issue</h2>

                <form onSubmit={this.addIssue}>

                    <div className="form-group">
                        <label>Issue Name</label>

                        <input
                            type="text"
                            placeholder="Enter issue name"
                            value={this.state.issue}
                            onChange={(e) => {
                                this.setState({
                                    issue: e.target.value
                                });
                            }}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Issue Status</label>

                        <select
                            value={this.state.status}
                            onChange={(e) => {
                                this.setState({
                                    status: e.target.value
                                });
                            }}
                        >
                            <option value="Open">Open</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    <button type="submit">
                        + Add Issue
                    </button>

                </form>

            </div>
        );
    }
}

export default App;
