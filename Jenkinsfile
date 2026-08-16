pipeline {

    agent any

    tools {
        nodejs 'NodeRun'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out code from GitHub...'
            }
        }

        stage('Check Node and NPM') {
            steps {
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx playwright test'
            }
        }
    }

    post {

        always {
            echo 'Playwright execution completed.'
        }

        success {
            echo 'Playwright tests PASSED.'
        }

        failure {
            echo 'Playwright tests FAILED.'
        }
    }
}
