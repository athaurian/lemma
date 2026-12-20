---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 62
question_label: "9.9 Exercise 62"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Use Maclaurin's Formula, rather than l'Hôpital's Rule, to find

(a) $\lim_{x\to 0}\frac{\sin x-x+x^3/6}{x^5}$

(b) $\lim_{x\to 0}\frac{\cos x-1+x^2/2-x^4/24}{x^6}$

## Hint

Replace $\sin x$ and $\cos x$ by their Maclaurin series and collect the lowest power of $x$ in the numerator.

## Solution

(a) Since $\sin x=x-\frac{x^3}{6}+\frac{x^5}{120}-\frac{x^7}{5040}+\cdots$,

$$\sin x-x+\frac{x^3}{6}=\frac{x^5}{120}-\frac{x^7}{5040}+\cdots=x^5\left(\frac{1}{120}-\frac{x^2}{5040}+\cdots\right),$$

so the quotient equals $\frac{1}{120}-\frac{x^2}{5040}+\cdots$ and

$$\lim_{x\to 0}\frac{\sin x-x+x^3/6}{x^5}=\frac{1}{120}.$$

(b) Since $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}-\frac{x^6}{720}+\cdots$,

$$\cos x-1+\frac{x^2}{2}-\frac{x^4}{24}=-\frac{x^6}{720}+\frac{x^8}{40320}-\cdots=x^6\left(-\frac{1}{720}+\frac{x^2}{40320}-\cdots\right),$$

so

$$\lim_{x\to 0}\frac{\cos x-1+x^2/2-x^4/24}{x^6}=-\frac{1}{720}.$$
