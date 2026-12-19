namespace ABCD.Lib {
    public class RecaptchaSettings {
        public bool Enabled { get; set; } = true;
        public string ApiKey { get; set; } = string.Empty;
        public float ScoreThreshold { get; set; } = 0.5f;
    }
}
