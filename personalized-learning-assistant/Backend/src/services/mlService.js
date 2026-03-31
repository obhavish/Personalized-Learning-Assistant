import { spawn } from "child_process";

export const predictSkillLevel = (percentage) => {
  return new Promise((resolve, reject) => {

    const pythonProcess = spawn("python", ["src/ml/predict.py", percentage]);

    let result = "";

    pythonProcess.stdout.on("data", (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      console.error("Python error:", data.toString());
      reject(data.toString());
    });

    pythonProcess.on("close", () => {
      resolve(result.trim());
    });

  });
};