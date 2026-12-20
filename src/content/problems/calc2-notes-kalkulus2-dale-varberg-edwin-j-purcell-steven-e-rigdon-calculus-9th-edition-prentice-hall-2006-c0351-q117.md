---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q117
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q117.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 362 / book p. 353)
has_diagram: false
---
## Problem

(Carbon Dating) All living things contain carbon 12, which is stable, and carbon 14, which is radioactive. While a plant or animal is alive, the ratio of these two isotopes of carbon remains unchanged, since the carbon 14 is constantly renewed; after death, no more carbon 14 is absorbed. The half-life of carbon 14 is 5730 years. If charred logs of an old fort show only 70% of the carbon 14 expected in living matter, when did the fort burn down? Assume that the fort burned soon after it was built of freshly cut logs.

## Hint

Solve $0.70 = 2^{-t/5730}$ for $t$.

## Solution

After $t$ years the fraction of carbon 14 left is $2^{-t/5730}$. With 70% remaining,
$$0.70 = 2^{-t/5730} \implies t = \frac{5730\ln(1/0.70)}{\ln 2} \approx 2949 \text{ years}.$$
The fort burned about $2949$ years ago.
