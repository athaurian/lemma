---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q436"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 46
question_label: "10.4 Exercise 46"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q436.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 544)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 35-46, find the length of the parametric curve defined over the given interval.

46. $x = \sin t - t\cos t$, $y = \cos t + t\sin t$; $\frac{\pi}{4} \le t \le \frac{\pi}{2}$

## Hint

Differentiate carefully, several terms cancel, and you should find $x' = t\sin t$ and $y' = t\cos t$. Then the speed is just $t$.

## Solution

Differentiating,
$$x' = \cos t - \cos t + t\sin t = t\sin t, \qquad y' = -\sin t + \sin t + t\cos t = t\cos t.$$
Hence
$$x'^2 + y'^2 = t^2(\sin^2 t + \cos^2 t) = t^2,$$
and on $\left[\frac{\pi}{4}, \frac{\pi}{2}\right]$ the speed is $t$. Therefore
$$L = \int_{\pi/4}^{\pi/2}t\,dt = \left[\frac{t^2}{2}\right]_{\pi/4}^{\pi/2} = \frac{1}{2}\left(\frac{\pi^2}{4} - \frac{\pi^2}{16}\right) = \frac{3\pi^2}{32}.$$
