---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q002"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 49
question_label: "7.2 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q002.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 49-54, use integration by parts to derive the given formula.*

$$\int \sin x \sin 3x \, dx = -\frac{3}{8}\sin x \cos 3x + \frac{1}{8}\cos x \sin 3x + C$$

## Hint

Integrate by parts twice, choosing $u$ to be the trigonometric factor that you differentiate each time.

## Solution

Let $I = \int \sin x \sin 3x \, dx$. Take $u = \sin x$ and $dv = \sin 3x \, dx$, so $du = \cos x \, dx$ and $v = -\frac{1}{3}\cos 3x$. Then

$$I = -\frac{1}{3}\sin x \cos 3x + \frac{1}{3}\int \cos x \cos 3x \, dx.$$

For $J = \int \cos x \cos 3x \, dx$ take $u = \cos x$, $dv = \cos 3x \, dx$, so $du = -\sin x \, dx$ and $v = \frac{1}{3}\sin 3x$:

$$J = \frac{1}{3}\cos x \sin 3x + \frac{1}{3}\int \sin x \sin 3x \, dx = \frac{1}{3}\cos x \sin 3x + \frac{1}{3}I.$$

Substituting back,

$$I = -\frac{1}{3}\sin x \cos 3x + \frac{1}{3}\left(\frac{1}{3}\cos x \sin 3x + \frac{1}{3}I\right) = -\frac{1}{3}\sin x \cos 3x + \frac{1}{9}\cos x \sin 3x + \frac{1}{9}I.$$

Hence $\frac{8}{9}I = -\frac{1}{3}\sin x \cos 3x + \frac{1}{9}\cos x \sin 3x$ and

$$I = \boxed{-\frac{3}{8}\sin x \cos 3x + \frac{1}{8}\cos x \sin 3x + C}.$$

