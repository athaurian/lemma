---
id: "calc1-notes-varberg-calculus-c0399-q084"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q084.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the earth will not support a population of more than 16 billion and that there were 2 billion people in 1925 and 4 billion people in 1975. Then, if $y$ is the population $t$ years after 1925, an appropriate model is the logistic differential equation $\frac{dy}{dt} = ky(16-y)$. (a) Solve this differential equation. (b) Predict the population in 2015. (c) When will the population be 9 billion?

## Hint

$y = \frac{16}{1+7e^{-16kt}}$ and $y(50)=4$ determines $k$.

## Solution

(a) With $L=16$, $y_0=2$: $y = \boxed{\frac{16}{1+7e^{-16kt}}}$. Since $y(50)=4$, $1+7e^{-800k}=4$, so $e^{-800k}=3/7$ and $k = \boxed{\frac{1}{800}\ln\frac{7}{3}}$. (b) At $t=90$ (the year 2015): $y = \boxed{\frac{16}{1+7(3/7)^{9/5}}}\approx 6.29$ billion. (c) $y=9$ gives $1+7e^{-16kt}=\frac{16}{9}$, so $t = \frac{1}{16k}\ln 9 = \boxed{\frac{50\ln 9}{\ln(7/3)}} \approx 129.7$ years after 1925, that is, during 2054.
