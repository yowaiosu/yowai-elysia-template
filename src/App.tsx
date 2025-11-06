import { useState } from "react";
import { Button } from "./components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "./components/ui/card";
import { Textarea } from "./components/ui/textarea";
import "./index.css";

import { treaty } from "@elysiajs/eden";
import type { Api } from "../server/api";
const { api } = treaty<Api>("localhost:3000");

export function App() {
  const [response, setResponse] = useState("");
  async function funyaosu() {
    const { data } = await api.test.get();
    setResponse(JSON.stringify(data));
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>ふにゃおすボタン</CardTitle>
          <CardDescription>/api/testにGETを送信するぼたん</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Button className="w-full" onClick={funyaosu}>
            おして！
          </Button>
          <Textarea value={response} readOnly></Textarea>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
