---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q234"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 234
question_label: "Sample Test Problem 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q234.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(x,y,z)=xy^{2}/(1+z^{2})$, use differentials to estimate $f(1.01,1.98,2.03)$.

## Hint

Base the differential at $(1,2,2)$, where $f=0.8$, with increments $0.01$, $-0.02$, $0.03$.

## Solution

At $(1,2,2)$, $f=\frac{1\cdot 4}{5}=0.8$. The partial derivatives are
$$f_x=\frac{y^{2}}{1+z^{2}}=\frac{4}{5},\qquad f_y=\frac{2xy}{1+z^{2}}=\frac{4}{5},\qquad f_z=-\frac{2xyz y^{2}}{(1+z^{2})^{2}}\Big|_{(1,2,2)}=-\frac{2(1)(4)(2)}{25}=-\frac{16}{25}.$$
Wait: $f_z=-\dfrac{2z\,xy^{2}}{(1+z^{2})^{2}}=-\dfrac{2(2)(4)}{25}=-\dfrac{16}{25}$.
Hence
$$df=\frac{4}{5}(0.01)+\frac{4}{5}(-0.02)-\frac{16}{25}(0.03)=0.008-0.016-0.0192=-0.0272,$$
and
$$f(1.01,1.98,2.03)\approx 0.8-0.0272=0.7728.$$
