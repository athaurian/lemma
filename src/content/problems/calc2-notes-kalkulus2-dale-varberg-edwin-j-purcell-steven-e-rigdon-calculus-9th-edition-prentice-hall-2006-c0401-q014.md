---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q014"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 61
question_label: "7.2 Exercise 61"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q014.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 55-61, derive the given reduction formula using integration by parts.*

$$\int \cos^{\alpha}\beta x \, dx = \frac{\cos^{\alpha-1}\beta x \sin \beta x}{\alpha\beta} + \frac{\alpha-1}{\alpha}\int \cos^{\alpha-2}\beta x \, dx$$

## Hint

Write $\cos^{\alpha}\beta x = \cos^{\alpha-1}\beta x\cos \beta x$ and integrate by parts.

## Solution

Write $\cos^{\alpha}\beta x = \cos^{\alpha-1}\beta x\cos \beta x$ and take $u = \cos^{\alpha-1}\beta x$, $dv = \cos \beta x \, dx$. Then

$$du = -(\alpha-1)\beta\cos^{\alpha-2}\beta x\sin \beta x \, dx, \qquad v = \frac{\sin \beta x}{\beta},$$

so

$$I = \frac{\cos^{\alpha-1}\beta x\sin \beta x}{\beta} + (\alpha-1)\int \cos^{\alpha-2}\beta x\sin^2\beta x \, dx.$$

Since $\sin^2\beta x = 1 - \cos^2\beta x$,

$$I = \frac{\cos^{\alpha-1}\beta x\sin \beta x}{\beta} + (\alpha-1)\int \cos^{\alpha-2}\beta x \, dx - (\alpha-1)I,$$

hence

$$\alpha I = \frac{\cos^{\alpha-1}\beta x\sin \beta x}{\beta} + (\alpha-1)\int \cos^{\alpha-2}\beta x \, dx$$

and

$$\boxed{\int \cos^{\alpha}\beta x \, dx = \frac{\cos^{\alpha-1}\beta x \sin \beta x}{\alpha\beta} + \frac{\alpha-1}{\alpha}\int \cos^{\alpha-2}\beta x \, dx}.$$

