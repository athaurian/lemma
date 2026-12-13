---
id: "calc1-worksheet-08-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 8: Integral Tak Tentu & Teknik Integrasi"
paper_slug: "calc1-worksheet-08"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "derivatives"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-worksheet-08-q01.py"
source_files:
  - "calc_01/worksheets/worksheet_08.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. Lengkapi tabel berikut

| $f(x)$ | $df(x)$ |
| --- | --- |
| $\tan(2x)$ | |
| $(x-2)^3$ | |
| $\ln x$ | |
| $e^{4x}$ | |
| $2^{2x}$ | |
| $\cos(3x)$ | |

## Hint

The differential of a function is $df(x) = f'(x)\,dx$. Differentiate each entry of the first column, using the chain rule where the argument is not just $x$, then append $dx$.

## Solution

Differentiate each $f$ and multiply by $dx$:

| $f(x)$ | $df(x)$ |
| --- | --- |
| $\tan(2x)$ | $\boxed{2\sec^2(2x)\,dx}$ |
| $(x-2)^3$ | $\boxed{3(x-2)^2\,dx}$ |
| $\ln x$ | $\boxed{\dfrac{1}{x}\,dx}$ |
| $e^{4x}$ | $\boxed{4e^{4x}\,dx}$ |
| $2^{2x}$ | $\boxed{2^{2x}\cdot 2\ln 2\,dx}$ |
| $\cos(3x)$ | $\boxed{-3\sin(3x)\,dx}$ |

Worked entries: for $\tan(2x)$ apply the chain rule: $\sec^2(2x)\cdot 2$. For $2^{2x}$ write $2^{2x} = e^{2x\ln 2}$, whose derivative is $2\ln 2\,e^{2x\ln 2} = 2^{2x}\cdot 2\ln 2$. For $\cos(3x)$ the derivative is $-\sin(3x)\cdot 3$.
