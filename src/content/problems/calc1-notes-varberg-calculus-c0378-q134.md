---
id: "calc1-notes-varberg-calculus-c0378-q134"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 76
question_label: "76"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q134.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 384
    excerpt: '■ EXAMPLE 2 Find L1 ln x dx. SOLUTION We make the following substitutions: u = ln x'

---

## Problem

Let $G_n = \sqrt[n]{(n+1)(n+2)\cdots(n+n)}$. Show that $\lim_{n\to\infty}(G_n/n) = 4/e$. (Hint: consider $\ln(G_n/n)$, recognize it as a Riemann sum, and use Example 2.)

## Hint

Take logarithms and turn the sum into a Riemann sum over $[0,1]$.

## Solution

$\ln\frac{G_n}{n} = \frac{1}{n}\sum_{k=1}^{n}\ln\left(1+\frac{k}{n}\right)$, a right Riemann sum for $\int_0^1\ln(1+x)\,dx = 2\ln 2 - 1 = \ln\frac{4}{e}$. Since $\ln$ is continuous, $\lim \ln\frac{G_n}{n} = \ln\frac{4}{e}$, hence $\lim\frac{G_n}{n} = \boxed{\frac{4}{e}}$.
