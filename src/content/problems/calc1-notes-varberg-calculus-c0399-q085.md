---
id: "calc1-notes-varberg-calculus-c0399-q085"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q085.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Problem 49
    id: calc1-notes-varberg-calculus-c0399-q084

---

## Problem

Do Problem 49 assuming that the upper limit for the population is 10 billion.

## Hint

$y = \frac{10}{1+4e^{-10kt}}$ and $y(50)=4$ determines $k$.

## Solution

With $L=10$ and $y_0=2$: $y = \frac{10}{1+4e^{-10kt}}$. Since $y(50)=4$, $1+4e^{-500k}=\frac{10}{4}$, so $e^{-500k}=3/8$ and $k=\boxed{\frac{1}{500}\ln\frac{8}{3}}$. (b) At $t=90$: $y = \frac{10}{1+4(3/8)^{9/5}} \approx \boxed{5.74}$ billion. (c) $y=9$ gives $1+4e^{-10kt}=\frac{10}{9}$, so $t = \frac{50\ln 36}{\ln(8/3)} \approx \boxed{182.7}$ years after 1925, that is, around 2108.
