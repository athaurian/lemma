---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 354
question_label: "13.3 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q354.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

9. $\displaystyle\int_{0}^{\pi/9}\int_{\pi/4}^{3r}\sec^{2}\theta\,d\theta\,dr$

## Hint

$\int\sec^{2}\theta\,d\theta=\tan\theta$.

## Solution

$$\int_{0}^{\pi/9}\int_{\pi/4}^{3r}\sec^{2}\theta\,d\theta\,dr=\int_{0}^{\pi/9}\left(\tan 3r-1\right)dr=\left[-\frac{1}{3}\ln\cos 3r-r\right]_{0}^{\pi/9}=\frac{\ln 2}{3}-\frac{\pi}{9}.$$
