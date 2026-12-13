---
id: "calc1-uas-2023-q05"
course: "calc1"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2023/2024)"
paper_slug: "calc1-uas-2023"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2023-q05.py"
source_files:
  - "calc_01/exams/uas-2023/uas_2023_soal.pdf (p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah nilai rata – rata dari fungsi

$$f(x) = x^2\sin(2x) + \frac{x^2+2x+4}{x^2+2x+2}$$

pada interval $[-1,1]$.

Petunjuk: Ingat kembali sifat fungsi ganjil dan fungsi genap.

## Hint

Split $f$ into an odd part and an even part. The average value on $[-1,1]$ is $\frac{1}{2}\int_{-1}^1 f(x)\,dx$, and the integral of the odd part equals zero over the symmetric interval.

## Solution

The average value of $f$ on $[-1,1]$ is

$$\bar{f} = \frac{1}{1-(-1)}\int_{-1}^1 f(x)\,dx = \frac{1}{2}\int_{-1}^1 f(x)\,dx.$$

The term $x^2\sin(2x)$ is odd, because $x^2$ is even and $\sin(2x)$ is odd. Its integral over the symmetric interval $[-1,1]$ is $0$.

For the second term, simplify the fraction:

$$\frac{x^2+2x+4}{x^2+2x+2} = \frac{(x^2+2x+2)+2}{x^2+2x+2} = 1 + \frac{2}{(x+1)^2+1}.$$

Its integral is

$$\int_{-1}^1 \left(1 + \frac{2}{(x+1)^2+1}\right) dx = 2 + 2\bigl[\arctan(x+1)\bigr]_{-1}^1 = 2 + 2\arctan(2).$$

Combining both terms,

$$\bar{f} = \frac{1}{2}\bigl(0 + 2 + 2\arctan(2)\bigr) = \boxed{1 + \arctan(2)} \approx 2.107.$$
