
pipeline {
  agent any

  parameters {
    choice(
      name: 'SERVICE',
      choices: ['frontend', 'backend'],
      description: 'Select service to deploy'
    )
  }

  environment {
    REGISTRY  = "vignesh407"
    IMAGE_TAG = "${BUILD_NUMBER}"
  }

  stages {

    stage('Set Service Variables') {
      steps {
        script {
          if (params.SERVICE == 'frontend') {
            env.IMAGE_NAME   = "${REGISTRY}/frontend-app"
            env.BUILD_PATH   = "${WORKSPACE}/frontend"
            env.HELM_CHART   = "${WORKSPACE}/frontend/helm/frontend"
            env.NAMESPACE    = "frontend-prod"
            env.RELEASE_NAME = "frontend-prod"
          }

          if (params.SERVICE == 'backend') {
            env.IMAGE_NAME   = "${REGISTRY}/order-service"
            env.BUILD_PATH   = "${WORKSPACE}/backend"
            env.HELM_CHART   = "${WORKSPACE}/backend/helm/order-service"
            env.NAMESPACE    = "order-prod"
            env.RELEASE_NAME = "order-prod"
          }
        }
      }
    }

    stage('Docker Build') {
      steps {
        sh """
          set -e
          export DOCKER_BUILDKIT=0
          echo "Building image from: ${BUILD_PATH}"
          docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ${BUILD_PATH}
        """
      }
    }

    stage('Docker Push') {
      steps {
        withCredentials([usernamePassword(
          credentialsId: 'dockerhub_ID',
          usernameVariable: 'DOCKER_USER',
          passwordVariable: 'DOCKER_PASS'
        )]) {
          sh """
            set -e
            echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            docker push ${IMAGE_NAME}:${IMAGE_TAG}
          """
        }
      }
    }

    stage('Helm Deploy (Zero Downtime)') {
      steps {
        sh """
          set -e
          helm upgrade --install ${RELEASE_NAME} ${HELM_CHART} \
            --set image.repository=${IMAGE_NAME} \
            --set image.tag=${IMAGE_TAG} \
            -n ${NAMESPACE} --create-namespace
        """
      }
    }
  }

  post {
    success {
      echo "✅ ${SERVICE} deployed successfully with image tag ${IMAGE_TAG}"
    }
    failure {
      echo "❌ Pipeline failed. Check logs."
    }
  }
}
