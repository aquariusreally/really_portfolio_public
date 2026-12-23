import React from 'react'

const classifiers = [
  ['Linear SVM', 'Multiscale HOG, patch codes'],
  ['RBF SVM', 'Spatial features, modified compact features, full image with centre crop'],
  ['Logistic regression', 'HOG with colour and texture, modified compact features, patch codes'],
  ['KNN', 'HOG with colour and texture, modified compact features (excluded)'],
  ['Random forest', 'Modified compact features'],
  ['Extra Trees', 'Colour and texture'],
  ['Histogram gradient boosting', 'Colour and texture']
]

const icons = {
  'Linear SVM': 'M3 21 21 3 M6 5h4v4H6z M16 15a2 2 0 1 0 .01 0',
  'RBF SVM': 'M12 3a9 9 0 1 0 .01 0 M12 8a4 4 0 1 0 .01 0 M12 12h.1',
  'Logistic regression': 'M3 3v18h18 M6 17c11 0 2-12 15-12',
  'KNN': 'M12 10a2 2 0 1 0 .01 0 M5 3a2 2 0 1 0 .01 0 M19 4a2 2 0 1 0 .01 0 M9 17a2 2 0 1 0 .01 0 M7 7l3 3m4 0 3-2m-6 6-1 3',
  'Random forest': 'M8 3 2 16h12z M8 16v5 M13 10l3-5 6 12h-5m-1 0v4',
  'Extra Trees': 'M10 2h4v4h-4z M12 6v5M5 15v-4h14v4 M2 15h6v6H2z M16 15h6v6h-6z',
  'Histogram gradient boosting': 'M3 21h18 M5 17v-5h3v5 M11 17V8h3v9 M17 17V3h3v14'
}

export default function Pipeline() {
  return <figure className="pipeline">
    <figcaption>Model selection</figcaption>
    <table aria-label="13 ten-class classifiers grouped by algorithm">
      <thead><tr><th scope="col">Algorithm</th><th scope="col">Feature sets tested</th></tr></thead>
      <tbody>{classifiers.map(([model,features])=>
        <tr key={model}>
          <th scope="row"><span className="algorithm">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[model]}/></svg>
            {model}
          </span></th>
          <td>{features}</td>
        </tr>
      )}</tbody>
    </table>
    <p className="specialists">Three additional SVMs specialised in cat vs dog, bird vs deer, and animal vs vehicle.</p>
    <ol>
      <li><b>Compare</b>Test all 16 models together, then remove one at a time.</li>
      <li><b>Rank</b>Compare each combination using five-fold cross-validation.</li>
      <li><b>Select</b>Accuracy peaked without the KNN model trained on modified compact features.</li>
    </ol>
    <div className="specialists">
      <h4>Why stacking?</h4>
      Different models picked up different visual cues. Instead of giving each model an equal vote (majority voting), we used logistic regression to learn which scores to trust for each class.
    </div>
    <div className="score">
      <svg viewBox="0 0 24 20" aria-hidden="true">{[5,10,15].map(y=><path key={y} d={'M1 '+y+'q2.5 -3 5 0t5 0 5 0 5 0'}/>)}</svg>
      Public Kaggle score <strong>0.80200</strong>
    </div>
  </figure>
}


