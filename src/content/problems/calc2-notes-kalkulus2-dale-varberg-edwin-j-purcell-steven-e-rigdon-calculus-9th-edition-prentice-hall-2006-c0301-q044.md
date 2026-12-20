---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of one arch of the cycloid of Problem 18. Hint: First show that

$$\left(\frac{dx}{d\theta}\right)^2 + \left(\frac{dy}{d\theta}\right)^2 = 4a^2\sin^2\left(\frac{\theta}{2}\right)$$

## Hint

Use $x = a(\theta - \sin\theta)$, $y = a(1 - \cos\theta)$ from the cycloid derivation, the identity $1 - \cos\theta = 2\sin^2(\theta/2)$, and one arch $0 \le \theta \le 2\pi$.

## Solution

For the cycloid

$$x = a(\theta - \sin\theta), \qquad y = a(1 - \cos\theta),$$

the derivatives are

$$\frac{dx}{d\theta} = a(1 - \cos\theta), \qquad \frac{dy}{d\theta} = a\sin\theta.$$

Hence

$$\left(\frac{dx}{d\theta}\right)^2 + \left(\frac{dy}{d\theta}\right)^2 = a^2\left[(1-\cos\theta)^2 + \sin^2\theta\right] = a^2\left(2 - 2\cos\theta\right).$$

Using $1 - \cos\theta = 2\sin^2(\theta/2)$,

$$a^2(2 - 2\cos\theta) = 4a^2\sin^2\left(\frac{\theta}{2}\right).$$

One arch corresponds to $0 \le \theta \le 2\pi$, where $\sin(\theta/2) \ge 0$, so

$$L = \int_0^{2\pi} 2a\sin\left(\frac{\theta}{2}\right)d\theta = 2a\left[-2\cos\left(\frac{\theta}{2}\right)\right]_0^{2\pi} = 2a(2 + 2) = 8a.$$

\boxed{8a}
