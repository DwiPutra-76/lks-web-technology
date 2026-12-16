export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
            <div className="container">
                <a className="navbar-brand" href="homepage.html">Facegram</a>
                <div className="navbar-nav">
                    <a className="nav-link" href="my-profile.html">@tomsgat</a>
                    <a className="nav-link" href="index.html">Logout</a>
                </div>
            </div>
        </nav>
    )
}