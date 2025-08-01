import React from "react";

interface ControlsProps {
  languageRegion: string;
  seed: string;
  avgLikes: number;
  avgReviews: number;
  onLanguageRegionChange: (value: string) => void;
  onSeedChange: (value: string) => void;
  onGenerateRandomSeed: () => void;
  onAvgLikesChange: (value: number) => void;
  onAvgReviewsChange: (value: number) => void;
  onExportToCSV: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  languageRegion,
  seed,
  avgLikes,
  avgReviews,
  onLanguageRegionChange,
  onSeedChange,
  onGenerateRandomSeed,
  onAvgLikesChange,
  onAvgReviewsChange,
  onExportToCSV,
}) => {
  return (
    <div className="controls">
      <div className="control-group">
        <label htmlFor="language-region">Language/Region:</label>
        <select
          id="language-region"
          value={languageRegion}
          onChange={(e) => onLanguageRegionChange(e.target.value)}
        >
          <option value="en-US">English (USA)</option>
          <option value="de-DE">German (Germany)</option>
          <option value="ja-JP">Japanese (Japan)</option>
          <option value="fr-FR">French (France)</option>
          <option value="es-ES">Spanish (Spain)</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="seed">Seed:</label>
        <input
          type="text"
          id="seed"
          value={seed}
          onChange={(e) => onSeedChange(e.target.value)}
        />
        <button type="button" onClick={onGenerateRandomSeed}>
          Generate Random Seed
        </button>
      </div>

      <div className="control-group">
        <label htmlFor="avg-likes">
          Average Likes per Book: {avgLikes.toFixed(1)}
        </label>
        <input
          type="range"
          id="avg-likes"
          min="0"
          max="10"
          step="0.1"
          value={avgLikes}
          onChange={(e) => onAvgLikesChange(parseFloat(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label htmlFor="avg-reviews">Average Reviews per Book:</label>
        <input
          type="number"
          id="avg-reviews"
          min="0"
          step="0.1"
          value={avgReviews}
          onChange={(e) => onAvgReviewsChange(parseFloat(e.target.value) || 0)}
        />
      </div>

      <div className="control-group">
        <button type="button" onClick={onExportToCSV}>
          Export to CSV
        </button>
      </div>
    </div>
  );
};

export default Controls;
