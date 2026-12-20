---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q315"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "9.3 Exercise 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. From Problem 37, we infer that

$$1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} \approx \gamma + \ln(n+1)$$

Use this to estimate the number of terms of the harmonic series that are needed to get a sum greater than 20 and compare with the result reported in Problem 44 of Section 9.2.

## Hint

Solve $\gamma + \ln(n+1) = 20$ for $n$.

## Solution

Set $\gamma + \ln(n+1) \approx 20$. With $\gamma \approx 0.57722$,

$$\ln(n+1) \approx 19.42278 \implies n+1 \approx e^{19.42278} \approx 2.72401\times 10^8,$$

so $n \approx 272{,}400{,}599$, about 272 million terms.

Problem 44 of Section 9.2 reports that $N = 272{,}400{,}600$ terms are needed for $S_N$ to exceed 20, which agrees to within one term (the estimate uses $\approx$ for $H_n$).
