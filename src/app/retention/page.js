"use client";
import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RetentionForm() {
  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [plan, setPlan] = useState([]);
  const [lastPayload, setLastPayload] = useState(null);
  
  const router=useRouter()
  
  const initialValues = {
    Age: "",
    BusinessTravel: "",
    Department: "",
    Education: "",
    EducationField: "",
    Gender: "",
    JobInvolvement: "",
    JobLevel: "",
    JobRole: "",
    MonthlyIncome: "",
    MonthlyRate: "",
    NumCompaniesWorked: "",
    PercentSalaryHike: "",
    PerformanceRating: "",
    StockOptionLevel: "",
    TotalWorkingYears: "",
    WorkLifeBalance: "",
    YearsAtCompany: "",
    YearsInCurrentRole: "",
    YearsWithCurrManager: "",
  };

  const validationSchema = Yup.object({
    Age: Yup.number().required(),
    BusinessTravel: Yup.string().required(),
    Department: Yup.string().required(),
    Education: Yup.number().required(),
    EducationField: Yup.string().required(),
    Gender: Yup.string().required(),
    JobInvolvement: Yup.number().required(),
    JobLevel: Yup.number().required(),
    JobRole: Yup.string().required(),
    MonthlyIncome: Yup.number().required(),
    MonthlyRate: Yup.number().required(),
    NumCompaniesWorked: Yup.number().required(),
    PercentSalaryHike: Yup.number().required(),
    PerformanceRating: Yup.number().required(),
    StockOptionLevel: Yup.number().required(),
    TotalWorkingYears: Yup.number().required(),
    WorkLifeBalance: Yup.number().required(),
    YearsAtCompany: Yup.number().required(),
    YearsInCurrentRole: Yup.number().required(),
    YearsWithCurrManager: Yup.number().required(),
  });

useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login"); // redirige si non connecté
    }
  }, [router]);
  
  // ------------------- PREDICTION -------------------
  const handle_predict = async (values) => {
    try {
      const token = localStorage.getItem("token");
      const payload = {
        ...values,
        Age: parseInt(values.Age),
        Education: parseInt(values.Education),
        JobInvolvement: parseInt(values.JobInvolvement),
        JobLevel: parseInt(values.JobLevel),
        MonthlyIncome: parseInt(values.MonthlyIncome),
        MonthlyRate: parseInt(values.MonthlyRate),
        NumCompaniesWorked: parseInt(values.NumCompaniesWorked),
        PercentSalaryHike: parseInt(values.PercentSalaryHike),
        PerformanceRating: parseInt(values.PerformanceRating),
        StockOptionLevel: parseInt(values.StockOptionLevel),
        TotalWorkingYears: parseInt(values.TotalWorkingYears),
        WorkLifeBalance: parseInt(values.WorkLifeBalance),
        YearsAtCompany: parseInt(values.YearsAtCompany),
        YearsInCurrentRole: parseInt(values.YearsInCurrentRole),
        YearsWithCurrManager: parseInt(values.YearsWithCurrManager),
      };

      setLastPayload(payload);

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        payload,
        { headers: { "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
         },
            //  body: JSON.stringify(token)
 
        }
      );

      setResult({
        ...response.data,
        prediction: Number(response.data.prediction),
      });
      setIsModalOpen(true);
    } catch (error) {
      const errors = error.response?.data?.detail
        ?.map((e) => `${e.loc.join(" > ")}: ${e.msg}`)
        .join(", ");
      setResult({ error: errors || error.message });
      setIsModalOpen(true);
    }
  };

  const goToFullResult = () => {
    setIsModalOpen(false);
    setStep(5);
  };

  // ------------------- GENERATE RETENTION PLAN -------------------
// const goToRetentionPlan = async () => {
//   try {
//     if (!lastPayload || !result) return;

//     const payload = {
//       ...lastPayload,
//       prediction: result.prediction
//       // prediction:1
//     };

//     const response = await axios.post(
//       "http://127.0.0.1:8000/generate_retention_plan",
//       payload,
//       { headers: { "Content-Type": "application/json" } }
//     );

//     setPlan(response.data.plan || []);
//     setIsModalOpen(false);
//     setStep(5);
//   } catch (error) {
//     console.error(error.response?.data);
//     setResult({ error: error.response?.data?.detail?.[0]?.msg || error.message });
//     setIsModalOpen(true);
//   }
// };

const goToRetentionPlan = async () => {
  try {
    if (!lastPayload) return;

    const payload = {
      ...lastPayload,
      prediction: 1 // force prediction = 1 for testing
    };

    const response = await axios.post(
      "http://127.0.0.1:8000/generate_retention_plan",
      payload,
      { headers: { "Content-Type": "application/json" } }
    );

    // Parse the text field
    const data = JSON.parse(response.data.text);

    setPlan(data.RetentionPlan || []);

    setIsModalOpen(false);
    setStep(5);
  } catch (error) {
    console.error(error.response?.data);
    setResult({ error: error.response?.data?.detail?.[0]?.msg || error.message });
    setIsModalOpen(true);
  }
};


  // ------------------- JSX -------------------
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg p-6 bg-white rounded-xl shadow-md">
        {step !== 5 && (
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handle_predict}
          >
            <Form className="space-y-4">
              {/* STEP 1 */}
              {step === 1 && (
                <>
                  <h2 className="text-xl font-semibold text-center">Step 1</h2>
                  <FieldBlock label="Age" name="Age" />
                  <SelectBlock label="Business Travel" name="BusinessTravel">
                    <option value="">Select</option>
                    <option value={1}>Travel Rarely</option>
                    <option value={2}>Non-Travel</option>
                    <option value={3}>Travel Frequently</option>
                  </SelectBlock>
                  <SelectBlock label="Department" name="Department">
                    <option value="">Select</option>
                    <option value={1}>Human Resources</option>
                    <option value={2}>Sales</option>
                    <option value={3}>Research & Development</option>
                  </SelectBlock>
                  <SelectBlock label="Education" name="Education">
                    <option value="">Select</option>
                    <option value={1}>Below College</option>
                    <option value={2}>College</option>
                    <option value={3}>Bachelor</option>
                    <option value={4}>Master</option>
                    <option value={5}>Doctor</option>
                  </SelectBlock>
                  <SelectBlock label="Education Field" name="EducationField">
                    <option value="">Select</option>
                    <option value={1}>Life Sciences</option>
                    <option value={2}>Medical</option>
                    <option value={3}>Marketing</option>
                    <option value={4}>Technical Degree</option>
                    <option value={5}>Other</option>
                    <option value={6}>Human Resources</option>
                  </SelectBlock>
                  <NavButtons next={() => setStep(2)} />
                </>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <>
                  <h2 className="text-xl font-semibold text-center">Step 2</h2>
                  <SelectBlock label="Gender" name="Gender">
                    <option value="">Select</option>
                    <option value={0}>Female</option>
                    <option value={1}>Male</option>
                  </SelectBlock>
                  <SelectBlock label="Job Involvement" name="JobInvolvement">
                    <option value="">Select</option>
                    <option value={1}>Low</option>
                    <option value={2}>Medium</option>
                    <option value={3}>High</option>
                    <option value={4}>Very High</option>
                  </SelectBlock>
                  <SelectBlock label="Job Level" name="JobLevel">
                    <option value="">Select</option>
                    <option value={1}>Low</option>
                    <option value={2}>Medium</option>
                    <option value={3}>High</option>
                    <option value={4}>Very High</option>
                    <option value={5}>Extra High</option>
                  </SelectBlock>
                  <SelectBlock label="Job Role" name="JobRole">
                    <option value="">Select</option>
                    <option value={1}>Sales Executive</option>
                    <option value={2}>Research Scientist</option>
                    <option value={3}>Laboratory Technician</option>
                    <option value={4}>Manufacturing Director</option>
                    <option value={5}>Healthcare Representative</option>
                    <option value={6}>Manager</option>
                    <option value={7}>Sales Representative</option>
                    <option value={8}>Research Director</option>
                    <option value={9}>Human Resources</option>
                  </SelectBlock>
                  <NavButtons back={() => setStep(1)} next={() => setStep(3)} />
                </>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <>
                  <h2 className="text-xl font-semibold text-center">Step 3</h2>
                  {[
                    "MonthlyIncome",
                    "MonthlyRate",
                    "NumCompaniesWorked",
                    "PercentSalaryHike",
                    "PerformanceRating",
                    "StockOptionLevel",
                  ].map((f) => (
                    <FieldBlock
                      key={f}
                      label={f.replace(/([A-Z])/g, " $1")}
                      name={f}
                    />
                  ))}
                  <NavButtons back={() => setStep(2)} next={() => setStep(4)} />
                </>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <>
                  <h2 className="text-xl font-semibold text-center">Step 4</h2>
                  {[
                    "TotalWorkingYears",
                    "WorkLifeBalance",
                    "YearsAtCompany",
                    "YearsInCurrentRole",
                    "YearsWithCurrManager",
                  ].map((f) => (
                    <FieldBlock
                      key={f}
                      label={f.replace(/([A-Z])/g, " $1")}
                      name={f}
                    />
                  ))}

                  <div className="flex flex-row gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="mt-2 w-full h-11 rounded-full bg-[#0F172A] text-white hover:opacity-90 transition-opacity hover:cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="mt-2 w-full h-11 rounded-full bg-[#0F172A] text-white hover:opacity-90 transition-opacity hover:cursor-pointer"
                    >
                      Predict
                    </button>
                  </div>
                </>
              )}
            </Form>
          </Formik>
        )}

        {/* ---------- Modal ---------- */}
        {result && isModalOpen && (
          <div className=" fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="p-10 space-y-4 bg-white rounded-xl w-96 shadow-lg relative">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                onClick={() => setIsModalOpen(false)}
              >
                X
              </button>
              {result.error ? (
                <p className="text-red-500">{result.error}</p>
              ) : (
                <>
                  <div className="flex">
                    <p className="text-lg font-bold pr-3">Prediction:</p>
                    <p
                      className={`text-lg font-semibold ${
                        result.prediction === 1 ? "text-red-400" : "text-green-400"
                      }`}
                    >
                      {result.prediction === 1 ? "Attrition Risk" : "No Risk"}
                    </p>
                  </div>
                  <p className="text-md">
                    Probability: {(result.probability * 100).toFixed(2)}%
                  </p>
                  <button
                    className="mt-4 w-full h-11 rounded-full bg-[#0F172A] text-white"
                    onClick={() =>
                      result.prediction === 1
                        ? goToRetentionPlan()
                        : goToFullResult()
                    }
                  >
                    {result.prediction === 1
                      ? "See the Retention Plan"
                      : "See Full Result"}
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* ---------- Step 5 / Final Result ---------- */}
        {step === 5 && result && (
          <div className="text-center p-6">
            {result.prediction === 1 ? (
              <>
                <h2 className="text-2xl font-semibold mb-4">Retention Plan:</h2>
                <ul className="list-disc text-left pl-6 space-y-2">
                  {plan.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
                <button
                  className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  onClick={() => setStep(1)}
                >
                  Back to Form
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-semibold mb-4">Prediction Result</h2>
                <p className="text-lg font-semibold">
                  Prediction: {result.prediction === 1 ? "Attrition Risk" : "No Risk"}
                </p>
                <p className="text-md">
                  Probability: {(result.probability * 100).toFixed(2)}%
                </p>
                <button
                  className="mt-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  onClick={() => setStep(1)}
                >
                  Back to Form
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Components ---------- */
const FieldBlock = ({ label, name }) => (
  <div>
    <label className="block font-medium">{label}</label>
    <Field type="number" name={name} className="w-full p-2 border rounded" />
    <ErrorMessage name={name} component="div" className="text-red-500 text-xs" />
  </div>
);

const SelectBlock = ({ label, name, children }) => (
  <div>
    <label className="block font-medium">{label}</label>
    <Field as="select" name={name} className="w-full p-2 border rounded">
      {children}
    </Field>
    <ErrorMessage name={name} component="div" className="text-red-500 text-xs" />
  </div>
);

const NavButtons = ({ back, next }) => (
  <div className="flex gap-2 mt-2">
    {back && (
      <button
        type="button"
        onClick={back}
        className="mt-2 w-full h-11 rounded-full bg-[#0F172A] text-white hover:opacity-90 transition-opacity hover:cursor-pointer"
      >
        Back
      </button>
    )}
    {next && (
      <button
        type="button"
        onClick={next}
        className="mt-2 w-full h-11 rounded-full bg-[#0F172A] text-white hover:opacity-90 transition-opacity hover:cursor-pointer"
      >
        Next
      </button>
    )}
  </div>
);
