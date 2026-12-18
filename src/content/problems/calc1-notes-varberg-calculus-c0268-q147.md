---
id: "calc1-notes-varberg-calculus-c0268-q147"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q147.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
references:
  - kind: problem
    label: Problem 41
    id: calc1-notes-varberg-calculus-c0268-q146

---

## Problem

Show that $2 \le \int_0^1\sqrt{4+x^4}\,dx \le \frac{21}{5}$. (See the hint for Problem 41.)

## Hint

Compare the integrand with $2$ and with $2+x^4$ on $[0,1]$.

## Solution

For $0 \le x \le 1$, $\sqrt{4+x^4} \ge 2$. Also $\left(2+x^4\right)^2 = 4+4x^4+x^8 \ge 4+x^4$, so $\sqrt{4+x^4} \le 2+x^4$. By the Comparison Property,

$$2 = \int_0^1 2\,dx \le \int_0^1\sqrt{4+x^4}\,dx \le \int_0^1\left(2+x^4\right)dx = 2+\frac15 = \frac{11}{5} \le \frac{21}{5}.$$
