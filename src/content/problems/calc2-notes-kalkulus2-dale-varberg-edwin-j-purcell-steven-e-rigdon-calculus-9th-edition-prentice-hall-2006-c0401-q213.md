---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q213"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 13
question_label: "7.4 Exercise 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q213.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int_{-2}^{-3}\frac{\sqrt{t^{2}-1}}{t^{3}}\,dt$$

## Hint

Substitute $t = \sec\theta$ for $\theta \in (\pi/2,\pi)$, and remember that $\sqrt{t^{2}-1} = |\tan\theta| = -\tan\theta$ there.

## Solution

Let $t = \sec\theta$. On $[-3,-2]$ we have $\theta \in [\arccos(-1/3), 2\pi/3]$ inside $(\pi/2,\pi)$, so $\tan\theta < 0$, $\sqrt{t^{2}-1} = |\tan\theta| = -\tan\theta$, and $dt = \sec\theta\tan\theta\,d\theta$. Thus

$$\frac{\sqrt{t^{2}-1}}{t^{3}}\,dt = \frac{(-\tan\theta)(\sec\theta\tan\theta)}{\sec^{3}\theta}\,d\theta = -\frac{\tan^{2}\theta}{\sec^{2}\theta}\,d\theta = -\sin^{2}\theta\,d\theta.$$

As $t$ runs from $-2$ to $-3$, $\theta$ runs from $2\pi/3$ to $\arccos(-1/3)$, so

$$\int_{-2}^{-3}\frac{\sqrt{t^{2}-1}}{t^{3}}\,dt = \int_{\arccos(-1/3)}^{2\pi/3}\sin^{2}\theta\,d\theta = \left[\frac{\theta}{2}-\frac{\sin 2\theta}{4}\right]_{\arccos(-1/3)}^{2\pi/3}.$$

At the upper limit, $\theta = 2\pi/3$ gives $\pi/3 + \sqrt{3}/8$ because $\sin(4\pi/3) = -\sqrt{3}/2$. At the lower limit, $\cos\theta = -1/3$ and $\sin\theta = 2\sqrt{2}/3$, so $\theta/2 - \sin\theta\cos\theta/2 = \frac{1}{2}\arccos(-1/3) + \frac{\sqrt{2}}{9}$. Therefore

$$\int_{-2}^{-3}\frac{\sqrt{t^{2}-1}}{t^{3}}\,dt = \frac{\pi}{3}+\frac{\sqrt{3}}{8}-\frac{1}{2}\arccos\left(-\frac13\right)-\frac{\sqrt{2}}{9}.$$

Using $\arccos(-1/3) = \pi-\arccos(1/3)$,

$$\boxed{\int_{-2}^{-3}\frac{\sqrt{t^{2}-1}}{t^{3}}\,dt = \frac{1}{2}\arccos\frac{1}{3}-\frac{\pi}{6}-\frac{\sqrt{2}}{9}+\frac{\sqrt{3}}{8}}.$$
