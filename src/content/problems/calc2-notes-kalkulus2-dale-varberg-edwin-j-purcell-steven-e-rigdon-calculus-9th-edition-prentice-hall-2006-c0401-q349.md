---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q349"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 49
question_label: "7.5 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q349.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the earth will not support a population of more than 16 billion and that there were 2 billion people in 1925 and 4 billion people in 1975. Then, if $y$ is the population $t$ years after 1925, an appropriate model is the logistic differential equation

$$\frac{dy}{dt} = ky(16-y)$$

(a) Solve this differential equation.

(b) Predict the population in 2015.

(c) When will the population be 9 billion?

## Hint

Solve the logistic equation with $L=16$ and $y(0)=2$, then use $y(50)=4$ to determine $k$.

## Solution

The carrying capacity is $L=16$. Separating as in the logistic formula and using $y(0)=2$:

$$\frac{y}{16-y} = Ke^{16kt}, \qquad K = \frac{2}{14} = \frac{1}{7},$$

$$y(t) = \frac{16}{1+7e^{-16kt}}.$$

(a) Since $y(50)=4$,

$$4 = \frac{16}{1+7e^{-800k}} \;\Rightarrow\; 1+7e^{-800k} = 4 \;\Rightarrow\; e^{-800k} = \frac{3}{7},$$

so $k = \frac{1}{800}\ln\frac{7}{3} \approx 0.00106$ and

$$y(t) = \frac{16}{1+7\left(\frac{3}{7}\right)^{t/50}}.$$

(b) For 2015, $t = 2015-1925 = 90$:

$$y(90) = \frac{16}{1+7\left(\frac{3}{7}\right)^{9/5}} \approx 6.341304856,$$

so the model predicts about $6.34$ billion people.

(c) Setting $y=9$:

$$9 = \frac{16}{1+7e^{-16kt}} \;\Rightarrow\; 1+7e^{-16kt} = \frac{16}{9} \;\Rightarrow\; e^{-16kt} = \frac{1}{9},$$

$$t = \frac{\ln 9}{16k} = \frac{50\ln 9}{\ln(7/3)} \approx 129.6606943.$$

That is about $129.7$ years after 1925, during the year 2054.

$$\boxed{k = \frac{1}{800}\ln\frac{7}{3}, \quad y(2015) \approx 6.34 \text{ billion}, \quad y = 9 \text{ billion at } t \approx 129.7 \text{ (year 2054)}}$$
