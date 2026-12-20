---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "Sample Test 38"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q133.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 19-38, evaluate the given improper integral or show that it diverges.

$$\int_{\pi/3}^{\pi/2} \frac{\tan x}{(\ln\cos x)^2}\,dx$$

## Hint

Substitute $v = \ln\cos x$, $dv = -\tan x\,dx$. The integrand blows up at $\pi/2$.

## Solution

Let $v = \ln\cos x$, $dv = -\tan x\,dx$. As $x$ runs from $\pi/3$ to $\pi/2$, $v$ runs from $\ln\frac{1}{2} = -\ln 2$ to $-\infty$. Then

$$\int_{\pi/3}^{\pi/2} \frac{\tan x}{(\ln\cos x)^2}\,dx = \int_{-\ln 2}^{-\infty} -\frac{dv}{v^2} = \left[\frac{1}{v}\right]_{-\ln 2}^{-\infty} = 0 - \left(-\frac{1}{\ln 2}\right) = \frac{1}{\ln 2}.$$

The integral converges to $\frac{1}{\ln 2}$ (the integrand is unbounded at $\pi/2$ but the singularity is integrable).