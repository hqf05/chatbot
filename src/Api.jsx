import React, { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
const genAI = new GoogleGenerativeAI("AIzaSyATNRy7Cue9bjh5jPtCKQMMcvXQhDC8s40");

export default function Api() {
  const [input, setInput] = useState("");       
  const [response, setResponse] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [version , setVersion] = useState ("gemini-1.5-flash");
  const handleGenerate = async () => {
    setLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(input);
      const text = await result.response.text();
      
      const chat = genAI.chats.create({
        model: "gemini-1.5-flash", 
        history:[
            {
            role:"user",
            parts:[{text:"hello"}],
            },
            {
                role:"model",
                parts:[{text:"greate to meet you "}]
            },
        ],
      });
      setResponse(text);
      
    } catch (error) {
      console.error("حدث خطأ:", error);
      setResponse("حدث خطأ أثناء توليد النص.");
    }
    setLoading(false);
  };
  const handleVersion = async () => {
     
       const models = genAI.getGenerativeModel({model : "gemini-2.5-pro"});
       const result = await models.generateContent(input);
       const text = await result.response.text();
       
       setResponse(text);
        setVersion(text);
  }

 
  return (
    <div style={{ padding: 24 , direction:"rtl" }}>
      <h2>جرب Gemini Alaa</h2>
      <TextField
        fullWidth
        label="أدخل سؤالك"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        margin="normal"
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? "جاري التوليد..." : "توليد"}
      </Button>

      {response && (
        <div style={{ marginTop: 20 }}>
          <h3>الرد:</h3>
          <p>{response}</p>
        </div>
      )}
      <FormControl sx={{m: 1 , minWidth: 120}}>
      <InputLabel id="demo-simple-select-helper-label">select</InputLabel>
      <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          label="select"
          onChange={handleVersion}
          value={version}
          
        >
            <MenuItem value="">
            <em>Gemini 2.5 Flash</em>
          </MenuItem>
          <MenuItem onChange={handleVersion}>gemini-2.5-pro</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
   
    </div>

  );
}