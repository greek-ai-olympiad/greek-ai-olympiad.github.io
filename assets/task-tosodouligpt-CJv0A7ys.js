const e=`title: Κλίση φανταστικών λέξεων
notebookUrl: https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook.ipynb
guideUrl: https://colab.research.google.com/github/greek-ai-olympiad/greek-ai-olympiad.github.io/blob/main/files/tosodouligpt/notebook_odigos.ipynb
active: true
widgetSubmit: false   # one place to submit: Υποβολές (the widget only shows answers)
gradingTimeout: 600   # seconds: 300 questions (1,300 with the hidden level) through the model on a slow laptop
levels:
  lexeis:
    name: Πραγματικές λέξεις
    order: 0
    weight: 1
  fantastikes:
    name: Φανταστικές λέξεις
    order: 1
    weight: 0
  krifes:
    name: Φανταστικές λέξεις (κρυφό)
    order: 2
    weight: 19
`;export{e as default};
