---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q095"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 55
question_label: "9.9 Exercise 55"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q095.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

If money is invested at an interest rate of $r$ compounded monthly, it will double in $n$ years, where $n$ satisfies

$$\left(1+\frac{r}{12}\right)^{12n}=2$$

(a) Show that

$$n=\ln 2\left[\frac{1}{12\ln(1+r/12)}\right]$$

(b) Use the Maclaurin polynomial of order 2 for $\ln(1+x)$ and a partial fraction decomposition to obtain the approximation

$$n \approx \frac{0.693}{r}+0.029$$

(c) Some people use the Rule of 72, $n \approx 72/(100r)$, to approximate $n$. Fill in the table to compare the values obtained from these three formulas.

| $r$ | $n$ (Exact) | $n$ (Approximation) | $n$ (Rule of 72) |
| --- | --- | --- | --- |
| 0.05 | | | |
| 0.10 | | | |
| 0.15 | | | |
| 0.20 | | | |

## Hint

Take logarithms for (a). For (b) use $\ln(1+x)\approx x-\frac{x^2}{2}=x\left(1-\frac{x}{2}\right)$ with $x=\frac{r}{12}$, then decompose $\frac{1}{x(1-x/2)}$.

## Solution

(a) Taking logarithms of $\left(1+\frac{r}{12}\right)^{12n}=2$ gives $12n\ln\left(1+\frac{r}{12}\right)=\ln 2$, hence

$$n=\frac{\ln 2}{12\ln(1+r/12)}=\ln 2\left[\frac{1}{12\ln(1+r/12)}\right].$$

(b) With $x=\frac{r}{12}$ and $\ln(1+x)\approx x-\frac{x^2}{2}=x\left(1-\frac{x}{2}\right)$,

$$n\approx\frac{\ln 2}{12x\left(1-\frac{x}{2}\right)}.$$

The partial fraction decomposition is

$$\frac{1}{12x\left(1-\frac{x}{2}\right)}=\frac{1}{12x}+\frac{1}{24\left(1-\frac{x}{2}\right)},$$

so

$$n\approx\ln 2\left(\frac{1}{12x}+\frac{1}{24\left(1-\frac{x}{2}\right)}\right)=\ln 2\left(\frac{1}{r}+\frac{1}{24\left(1-\frac{r}{24}\right)}\right).$$

For small $r$, $\frac{1}{24(1-r/24)}\approx\frac{1}{24}=0.0289$, and $\ln 2=0.6931$, so

$$n\approx\frac{0.693}{r}+0.029.$$

(c) Filling in the table (exact and approximate values rounded to three decimals):

| $r$ | $n$ (Exact) | $n$ (Approximation) | $n$ (Rule of 72) |
| --- | --- | --- | --- |
| 0.05 | 13.892 | 13.892 | 14.4 |
| 0.10 | 6.960 | 6.960 | 7.2 |
| 0.15 | 4.650 | 4.650 | 4.8 |
| 0.20 | 3.495 | 3.495 | 3.6 |

The approximation $\frac{0.693}{r}+0.029$ agrees with the exact value to three decimals, while the Rule of 72 is accurate only to a few tenths of a year.
