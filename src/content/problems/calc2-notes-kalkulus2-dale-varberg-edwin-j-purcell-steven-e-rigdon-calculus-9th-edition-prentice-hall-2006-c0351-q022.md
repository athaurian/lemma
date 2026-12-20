---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q022
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q022.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

In Problems 17-26, find the indicated derivative or integral.

22. $D_\theta \sqrt{\log_{10}(3^{\theta^2-\theta})}$

## Hint

First simplify: $\log_{10}(3^{\theta^2-\theta}) = (\theta^2-\theta)\log_{10} 3$. Then use the chain rule on the square root.

## Solution

Let $u = \log_{10}(3^{\theta^2-\theta}) = (\theta^2-\theta)\log_{10}3$. Then $u' = (2\theta - 1)\log_{10} 3$ and

$$D_\theta \sqrt{u} = \frac{u'}{2\sqrt{u}} = \frac{(2\theta-1)\log_{10}3}{2\sqrt{\log_{10}(3^{\theta^2-\theta})}}.$$

Equivalently, since $\log_{10}3 = \ln 3/\ln 10$,

$$D_\theta \sqrt{\log_{10}(3^{\theta^2-\theta})} = \frac{(2\theta-1)\ln 3}{2\ln 10\sqrt{(\theta^2-\theta)\ln 3/\ln 10}}.$$
