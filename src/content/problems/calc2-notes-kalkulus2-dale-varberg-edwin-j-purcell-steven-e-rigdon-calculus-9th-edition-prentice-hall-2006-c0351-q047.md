---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q047
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 355 / book p. 346)
has_diagram: false
---
## Problem

47. You suspect that the $xy$-data that you collect lie on either an exponential curve $y = Ab^x$ or a power curve $y = Cx^d$. To check, you plot $\ln y$ against $x$ on one graph and $\ln y$ against $\ln x$ on another graph. (Graphing calculators and CASs have options to make the vertical axis, or both the vertical and horizontal axes, a logarithmic scale.) Explain how these graphs will help you to come to a conclusion.

## Hint

Take logarithms of both models and see which one is linear in which variables.

## Solution

Take natural logarithms of each model.

- Exponential model $y = Ab^x$: $\ln y = \ln A + x\ln b$. Here $\ln y$ is a linear function of $x$, with slope $\ln b$ and intercept $\ln A$. So the plot of $\ln y$ against $x$ (a semilog plot) is a straight line exactly when the data are exponential.
- Power model $y = Cx^d$: $\ln y = \ln C + d\ln x$. Here $\ln y$ is a linear function of $\ln x$, with slope $d$ and intercept $\ln C$. So the plot of $\ln y$ against $\ln x$ (a log-log plot) is a straight line exactly when the data are a power law.

**Conclusion.** Whichever plot comes out straight identifies the model: a straight line on the semilog plot means $y = Ab^x$, a straight line on the log-log plot means $y = Cx^d$. Moreover the slope and intercept of the straight plot give the constants: for the exponential, $b = e^{\text{slope}}$ and $A = e^{\text{intercept}}$; for the power, $d = \text{slope}$ and $C = e^{\text{intercept}}$.
