---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q095"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 95
question_label: "12.7 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q095.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

25. The formula $1/R=1/R_{1}+1/R_{2}$ determines the combined resistance $R$ when resistors of resistance $R_{1}$ and $R_{2}$ are connected in parallel. Suppose that $R_{1}$ and $R_{2}$ were measured at 25 and 100 ohms, respectively, with possible errors in each measurement of 0.5 ohm. Calculate $R$ and give an estimate for the maximum error in this value.

## Hint

$R=R_{1}R_{2}/(R_{1}+R_{2})$, and $dR=R^{2}\left(dR_{1}/R_{1}^{2}+dR_{2}/R_{2}^{2}\right)$.

## Solution

First,
$$R=\frac{R_{1}R_{2}}{R_{1}+R_{2}}=\frac{(25)(100)}{125}=20\ \text{ohms}.$$
Differentiating $1/R=1/R_{1}+1/R_{2}$,
$$-\frac{dR}{R^{2}}=-\frac{dR_{1}}{R_{1}^{2}}-\frac{dR_{2}}{R_{2}^{2}},$$
so
$$dR=R^{2}\left(\frac{dR_{1}}{R_{1}^{2}}+\frac{dR_{2}}{R_{2}^{2}}\right).$$
With $|dR_{1}|,|dR_{2}|\le 0.5$,
$$\Delta R\approx 400\left(\frac{0.5}{625}+\frac{0.5}{10000}\right)=400(0.0008+0.00005)=400(0.00085)=0.34\ \text{ohms}.$$
So $R=20$ ohms with a maximum error of about $0.34$ ohm.