---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 61
question_label: "9.9 Exercise 61"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q101.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $x$ is in $[0,\pi/2]$ the error in using

$$\sin x \approx x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\frac{x^9}{9!}$$

is less than $5\times 10^{-5}$ and therefore, that this formula is good enough to build a four-place sine table.

## Hint

The right side is the 9th-order Maclaurin polynomial, and the remainder is the tail of an alternating series whose first omitted term is $\frac{x^{11}}{11!}$. Bound that term on $[0,\pi/2]$.

## Solution

The polynomial is $P_9(x)$, and for $x>0$ the remainder is the alternating tail

$$R_9(x)=-\frac{x^{11}}{11!}+\frac{x^{13}}{13!}-\cdots$$

The terms $\frac{x^{2k+1}}{(2k+1)!}$ decrease in $k$ on $[0,\pi/2]$, because the ratio of consecutive terms is $\frac{x^2}{(2k+2)(2k+3)}\le\frac{(\pi/2)^2}{6}<1$. By the alternating-series estimate,

$$|R_9(x)|\le\frac{x^{11}}{11!}\le\frac{(\pi/2)^{11}}{11!}\approx 3.6\times 10^{-6}<5\times 10^{-5}.$$

A four-place sine table needs an error below $0.5\times 10^{-4}=5\times 10^{-5}$, so the formula is accurate enough.
