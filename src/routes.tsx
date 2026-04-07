import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";

import { Projects } from "./pages/Portfolio";

export function Routes() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/" exact component={Projects} />
        <Redirect to="/" />
      </Switch>
    </BrowserRouter>
  );
}
