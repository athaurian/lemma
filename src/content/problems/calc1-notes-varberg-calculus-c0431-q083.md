---
id: "calc1-notes-varberg-calculus-c0431-q083"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 83
question_label: "Problem Set 8.2 #41"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q083.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Find each limit. Hint: Transform to problems involving a continuous variable $x$. Assume that $a>0$.

(a) $\displaystyle\lim_{n\to\infty} a^{1/n}$

(b) $\displaystyle\lim_{n\to\infty} n^{1/n}$

(c) $\displaystyle\lim_{n\to\infty} n\left(a^{1/n}-1\right)$

(d) $\displaystyle\lim_{n\to\infty} n\left(n^{1/n}-1\right)$

## Hint

Replace $n$ by a continuous variable and use $\ln(1+u)\sim u$: $a^{1/n}=e^{\ln a/n}$ and $n^{1/n}=e^{\ln n/n}$.

## Solution

(a) $a^{1/n}=\exp\!\left(\dfrac{\ln a}{n}\right)\to e^0=\boxed{1}$.

(b) $n^{1/n}=\exp\!\left(\dfrac{\ln n}{n}\right)\to e^0=\boxed{1}$ since $\dfrac{\ln n}{n}\to 0$.

(c) Write $u=a^{1/n}-1$, so $u\to 0$ and $n=\dfrac{\ln a}{\ln(1+u)}$. Then $n(a^{1/n}-1)=\dfrac{u\ln a}{\ln(1+u)}\to \boxed{\ln a}$ because $\ln(1+u)\sim u$.

(d) Similarly $n(n^{1/n}-1)=\dfrac{\ln n}{\ln(1+u)}u$ with $u=n^{1/n}-1\to 0$, giving $n(n^{1/n}-1)\sim \ln n\to\boxed{\infty}$.
