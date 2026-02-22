{ pkgs, ... }: {
  channel = "stable-24.05";
  packages = [
    pkgs.nodejs_20
    pkgs.nodePackages.npm
    pkgs.nodePackages.expo-cli
  ];
  idx = {
    extensions = [
      "dsznajder.es7-react-js-snippets"
    ];
    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "web"];
          manager = "web";
          env = {
            PORT = "3000";
          };
        };
      };
    };
  };
}