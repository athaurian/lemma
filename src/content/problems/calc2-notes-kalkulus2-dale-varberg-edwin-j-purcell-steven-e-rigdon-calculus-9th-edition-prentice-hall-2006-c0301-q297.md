---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q297"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q297.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Evaluate $\displaystyle\int_{\pi/4}^{\pi/3} \sec x\csc x\,dx$.

## Hint

Write $\sec x\csc x = \frac{1}{\sin x\cos x} = \frac{\sin^2 x + \cos^2 x}{\sin x\cos x} = \tan x + \cot x$.

## Solution

Since $\sec x\csc x = \tan x + \cot x$,
$$\int_{\pi/4}^{\pi/3} \sec x\csc x\,dx = \int_{\pi/4}^{\pi/3}(\tan x + \cot x)\,dx = \left[-\ln|\cos x| + \ln|\sin x|\right]_{\pi/4}^{\pi/3}.$$

At $x = \frac{\pi}{3}$: $-\ln\frac{1}{2} + \ln\frac{\sqrt{3}}{2} = \ln 2 + \ln\frac{\sqrt{3}}{2} = \ln\sqrt{3}$.

At $x = \frac{\pi}{4}$: $-\ln\frac{\sqrt{2}}{2} + \ln\frac{\sqrt{2}}{2} = 0$.

Hence the integral equals $\ln\sqrt{3} = \frac{1}{2}\ln 3$.

$$\boxed{\frac{1}{2}\ln 3}$$
