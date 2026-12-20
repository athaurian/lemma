---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 50
question_label: "7.5 Exercise 50"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q350.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Do Problem 49 assuming that the upper limit for the population is 10 billion.

## Hint

Same logistic solution with $L=10$ and $y(0)=2$, then fit $k$ with $y(50)=4$.

## Solution

Now the carrying capacity is $L=10$, and $y(0)=2$ gives $K = \frac{2}{8} = \frac{1}{4}$:

$$y(t) = \frac{10}{1+4e^{-10kt}}.$$

(a) Since $y(50)=4$,

$$4 = \frac{10}{1+4e^{-500k}} \;\Rightarrow\; 1+4e^{-500k} = \frac{5}{2} \;\Rightarrow\; e^{-500k} = \frac{3}{8},$$

so $k = \frac{1}{500}\ln\frac{8}{3} \approx 0.00196$ and

$$y(t) = \frac{10}{1+4\left(\frac{3}{8}\right)^{t/50}}.$$

(b) For 2015, $t=90$:

$$y(90) = \frac{10}{1+4\left(\frac{3}{8}\right)^{9/5}} \approx 5.936797267,$$

about $5.94$ billion people.

(c) Setting $y=9$:

$$9 = \frac{10}{1+4e^{-10kt}} \;\Rightarrow\; 1+4e^{-10kt} = \frac{10}{9} \;\Rightarrow\; e^{-10kt} = \frac{1}{36},$$

$$t = \frac{\ln 36}{10k} = \frac{50\ln 36}{\ln(8/3)} \approx 182.678021.$$

That is about $182.7$ years after 1925, during the year 2107.

$$\boxed{k = \frac{1}{500}\ln\frac{8}{3}, \quad y(2015) \approx 5.94 \text{ billion}, \quad y = 9 \text{ billion at } t \approx 182.7 \text{ (year 2107)}}$$
